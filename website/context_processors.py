"""Global template context processors for Ghar Niwas."""

import json
from .constants import (
    AMENITY_GROUPS,
    AREA_UNITS,
    BEDROOM_GROUPS,
    BUILDING_STRUCTURE_TYPES,
    COMMUTE_OPTIONS,
    FURNISHING_OPTIONS,
    LANDMARK_CATEGORIES,
    LISTING_BADGES,
    LISTING_INTENTS,
    MAX_BUDGET_PRESETS,
    MIN_BUDGET_PRESETS,
    OWNERSHIP_TYPES,
    POSSESSION_STATUS_OPTIONS,
    PROPERTY_CATEGORIES,
    PROPERTY_FACINGS,
    ROAD_ACCESS_TYPES,
    WATER_SUPPLY_OPTIONS,
)


def property_categories(request):
    """Expose single-source-of-truth property categories and filter constants to all templates."""
    cat_map = {
        cat['key']: {
            'label': cat['label'],
            'items': list(cat['subtypes']),
        }
        for cat in PROPERTY_CATEGORIES
    }
    return {
        'PROPERTY_CATEGORIES': PROPERTY_CATEGORIES,
        'PROPERTY_CATEGORIES_JSON': json.dumps(cat_map),
        'MIN_BUDGET_PRESETS': MIN_BUDGET_PRESETS,
        'MAX_BUDGET_PRESETS': MAX_BUDGET_PRESETS,
        'BEDROOM_GROUPS': BEDROOM_GROUPS,
        'FURNISHING_OPTIONS': FURNISHING_OPTIONS,
        'COMMUTE_OPTIONS': COMMUTE_OPTIONS,
        'AMENITY_GROUPS_JSON': json.dumps(AMENITY_GROUPS),
        'LISTING_INTENTS': LISTING_INTENTS,
        'LISTING_BADGES': LISTING_BADGES,
        'PROPERTY_FACINGS': PROPERTY_FACINGS,
        'ROAD_ACCESS_TYPES': ROAD_ACCESS_TYPES,
        'OWNERSHIP_TYPES': OWNERSHIP_TYPES,
        'POSSESSION_STATUS_OPTIONS': POSSESSION_STATUS_OPTIONS,
        'BUILDING_STRUCTURE_TYPES': BUILDING_STRUCTURE_TYPES,
        'WATER_SUPPLY_OPTIONS': WATER_SUPPLY_OPTIONS,
        'AREA_UNITS': AREA_UNITS,
        'LANDMARK_CATEGORIES': LANDMARK_CATEGORIES,
    }
