"""Global template context processors for Ghar Niwas."""

import json
from .constants import PROPERTY_CATEGORIES


def property_categories(request):
    """Expose the single-source-of-truth property categories to all templates."""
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
    }
