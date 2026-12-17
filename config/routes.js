/**
 * Route Mappings
 * (sails.config.routes)
 *
 * Your routes tell Sails what to do each time it receives a request.
 *
 * For more information on configuring custom routes, check out:
 * https://sailsjs.com/anatomy/config/routes-js
 */

module.exports.routes = {

  /***************************************************************************
  *                                                                          *
  * Make the view located at `views/homepage.ejs` your home page.            *
  *                                                                          *
  * (Alternatively, remove this and add an `index.html` file in your         *
  * `assets` directory)                                                      *
  *                                                                          *
  ***************************************************************************/

  '/': { action: 'homepage/render' },
  '/syllabus': { view: 'pages/syllabus' },
  '/blog': { action: 'blogitem/list' },
  '/secure/new-post': { action: 'blogitem/edit' },
  '/secure/edit-posts': { action: 'blogitem/manage'},

  // This is ONLY for debug purposes and shouldn't be accessable normally
  //'/blog-post': { view: 'pages/blog-post' }
  '/blog-post': { action: 'blogitem/view' },

  'POST /create-post': { action: 'blogitem/create'},
  'POST /update-post': { action: 'blogitem/update' },
  'POST /delete-post': { action: 'blogitem/delete' }


  /***************************************************************************
  *                                                                          *
  * More custom routes here...                                               *
  * (See https://sailsjs.com/config/routes for examples.)                    *
  *                                                                          *
  * If a request to a URL doesn't match any of the routes in this file, it   *
  * is matched against "shadow routes" (e.g. blueprint routes).  If it does  *
  * not match any of those, it is matched against static assets.             *
  *                                                                          *
  ***************************************************************************/


};
