from __future__ import annotations

import math
from typing import Iterable

import numpy as np

from ..schemas import Coordinates, OrganizationInDB, SearchFilters


def haversine_distance_km(a: Coordinates, b: Coordinates) -> float:
    radius = 6371.0
    lat1 = math.radians(a.lat)
    lng1 = math.radians(a.lng)
    lat2 = math.radians(b.lat)
    lng2 = math.radians(b.lng)

    dlat = lat2 - lat1
    dlng = lng2 - lng1

    sin_dlat = math.sin(dlat / 2) ** 2
    sin_dlng = math.sin(dlng / 2) ** 2

    c = 2 * math.atan2(math.sqrt(sin_dlat + math.cos(lat1) * math.cos(lat2) * sin_dlng),
                       math.sqrt(1 - (sin_dlat + math.cos(lat1) * math.cos(lat2) * sin_dlng)))
    return radius * c


def embedding_similarity(embedding_a: Iterable[float], embedding_b: Iterable[float]) -> float:
    vec_a = np.array(list(embedding_a))
    vec_b = np.array(list(embedding_b))

    norm_a = np.linalg.norm(vec_a)
    norm_b = np.linalg.norm(vec_b)
    if norm_a == 0 or norm_b == 0:
        return 0.0
    return float(np.dot(vec_a, vec_b) / (norm_a * norm_b))


def sdg_overlap_score(sdg_a: Iterable[int], sdg_b: Iterable[int]) -> float:
    set_a = set(sdg_a)
    set_b = set(sdg_b)
    if not set_a or not set_b:
        return 0.0
    overlap = len(set_a & set_b)
    return overlap / 17


def location_proximity_score(distance_km: float) -> float:
    # Logistic-style decay: 0 km -> 1.0, 100km -> ~0.5, 1000km -> ~0.09
    return 1.0 / (1.0 + distance_km / 100.0)


def calculate_match_score(org_a: OrganizationInDB, org_b: OrganizationInDB) -> float:
    similarity = embedding_similarity(org_a.embedding, org_b.embedding)
    sdg_score = sdg_overlap_score(org_a.sdg_focus, org_b.sdg_focus)
    distance = haversine_distance_km(org_a.location.coordinates, org_b.location.coordinates)
    location_score = location_proximity_score(distance)

    final_score = 0.60 * similarity + 0.25 * sdg_score + 0.15 * location_score
    return round(max(min(final_score * 100.0, 100.0), 0.0), 1)


def within_radius(candidate: OrganizationInDB, origin: Coordinates, radius_km: float) -> bool:
    distance = haversine_distance_km(candidate.location.coordinates, origin)
    return distance <= radius_km


def filter_candidates(
    candidates: Iterable[OrganizationInDB],
    filters: SearchFilters | None,
    origin: Coordinates,
) -> list[OrganizationInDB]:
    results: list[OrganizationInDB] = []
    for org in candidates:
        if filters is not None:
            if filters.organization_types and org.type not in filters.organization_types:
                continue
            if filters.sdgs and not set(filters.sdgs) & set(org.sdg_focus):
                continue
            if filters.location_radius_km is not None:
                radius_origin = filters.origin_coordinates or origin
                if not within_radius(org, radius_origin, filters.location_radius_km):
                    continue
        results.append(org)
    return results


def rank_matches(
    user_org: OrganizationInDB,
    candidate_orgs: Iterable[OrganizationInDB],
    filters: SearchFilters | None = None,
    top_k: int = 5,
) -> list[tuple[OrganizationInDB, float]]:
    filtered = filter_candidates(candidate_orgs, filters, user_org.location.coordinates)
    scored: list[tuple[OrganizationInDB, float]] = []
    for org in filtered:
        if org.id == user_org.id:
            continue
        score = calculate_match_score(user_org, org)
        scored.append((org, score))
    scored.sort(key=lambda row: row[1], reverse=True)
    return scored[:top_k]
