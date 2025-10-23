from __future__ import annotations

from datetime import datetime, timezone
from typing import Any

import httpx

from ..config import get_settings
from ..schemas import BlockchainTransaction

ETHERSCAN_API_URL = "https://api-sepolia.etherscan.io/api"
EXPLORER_TX_URL = "https://sepolia.etherscan.io/tx/"


async def _call_etherscan(params: dict[str, Any]) -> dict[str, Any] | None:
    settings = get_settings()
    if settings.etherscan_api_key:
        params.setdefault("apikey", settings.etherscan_api_key)

    timeout = httpx.Timeout(10.0, connect=5.0)
    try:
        async with httpx.AsyncClient(timeout=timeout) as client:
            response = await client.get(ETHERSCAN_API_URL, params=params)
        response.raise_for_status()
    except httpx.HTTPError:
        return None

    try:
        payload = response.json()
    except ValueError:
        return None

    if payload.get("status") == "0" and payload.get("message") != "OK":
        return None
    return payload.get("result")


def _hex_to_int(value: str | None) -> int | None:
    if not value:
        return None
    try:
        return int(value, 16)
    except (TypeError, ValueError):
        return None


def _hex_to_datetime(value: str | None) -> datetime | None:
    timestamp = _hex_to_int(value)
    if timestamp is None:
        return None
    return datetime.fromtimestamp(timestamp, tz=timezone.utc)


async def fetch_transaction(tx_hash: str) -> BlockchainTransaction | None:
    if not tx_hash:
        return None

    params = {
        "module": "proxy",
        "action": "eth_getTransactionByHash",
        "txhash": tx_hash,
    }
    result = await _call_etherscan(params)
    if not result:
        return None

    block_number = _hex_to_int(result.get("blockNumber"))
    timestamp = None
    if block_number is not None:
        block_result = await _call_etherscan(
            {
                "module": "proxy",
                "action": "eth_getBlockByNumber",
                "tag": hex(block_number),
                "boolean": "false",
            }
        )
        if block_result:
            timestamp = _hex_to_datetime(block_result.get("timestamp"))

    value_eth = None
    value_hex = result.get("value")
    if value_hex:
        value_int = _hex_to_int(value_hex)
        if value_int is not None:
            value_eth = value_int / 1e18

    return BlockchainTransaction(
        hash=tx_hash,
        from_address=result.get("from"),
        to_address=result.get("to"),
        value_eth=value_eth,
        block_number=block_number,
        timestamp=timestamp,
        explorer_url=f"{EXPLORER_TX_URL}{tx_hash}",
    )
