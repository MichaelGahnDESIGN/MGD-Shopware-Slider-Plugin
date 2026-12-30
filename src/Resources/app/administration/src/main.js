// CMS Element mgd-slider
import './module/sw-cms/elements/mgd-slider';

// Snippets aus module/sw-cms/snippet
import deDE from './module/sw-cms/snippet/de-DE.json';
import enGB from './module/sw-cms/snippet/en-GB.json';

Shopware.Locale.extend('de-DE', deDE);
Shopware.Locale.extend('en-GB', enGB);

// Baukasten Seite (Updates, Weitere Plugins, Automatische Updates) > src/Kit
import '../../../../Kit/Platform/Shopware/administration/mgd-kit.js';
