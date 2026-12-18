/**
 * -------------------------------------------------------------------------
 * News plugin for GLPI
 * -------------------------------------------------------------------------
 *
 * LICENSE
 *
 * This file is part of News.
 *
 * News is free software; you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation; either version 2 of the License, or
 * (at your option) any later version.
 *
 * News is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with News. If not, see <http://www.gnu.org/licenses/>.
 * -------------------------------------------------------------------------
 * @copyright Copyright (C) 2015-2023 by News plugin team.
 * @license   GPLv2 https://www.gnu.org/licenses/gpl-2.0.html
 * @link      https://github.com/pluginsGLPI/news
 * -------------------------------------------------------------------------
 */

pluginNewsCloseAlerts = function() {
<<<<<<< HEAD
    $(document).on("mousedown", ".plugin_news_alert .alert a[data-bs-dismiss=alert]", function() {
=======
    $(document).off("mousedown.pluginnews").on("mousedown.pluginnews", ".plugin_news_alert .alert a[data-bs-dismiss=alert]", function(event) {
>>>>>>> 2b10633 ([Perf] Fix slow display of pages showing alerts when many alerts exist (#253))
        var alert = $(this).closest(".plugin_news_alert");
        var id    = alert.attr('data-id');
        var a_url = CFG_GLPI.root_doc+"/plugins/news/ajax";
        $.post(a_url+"/hide_alert.php", {'id' : id});
    });
};

pluginNewsToggleAlerts = function() {
    $(document).off("click.pluginnews").on("click.pluginnews", ".plugin_news_alert-toggle",function() {
        var alert = $(this).closest(".plugin_news_alert");
        alert.toggleClass('expanded');
    });
}

// Handlers are delegated on document: bound once, they also cover alerts loaded later in tabs
$(function() {
    pluginNewsCloseAlerts();
    pluginNewsToggleAlerts();
});
