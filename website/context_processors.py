"""Global template context processors for Ghar Niwas."""

import json
from .constants import (
    AMENITY_GROUPS,
    BEDROOM_GROUPS,
    COMMUTE_OPTIONS,
    FURNISHING_OPTIONS,
    MAX_BUDGET_PRESETS,
    MIN_BUDGET_PRESETS,
    PROPERTY_CATEGORIES,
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
    }
