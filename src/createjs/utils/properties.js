/**
* properties - global properties on the createjs global object that can be shared
* with all sub-modules.
*
* Visit http://createjs.com/ for documentation, updates and examples.
*
* Copyright (c) 2025 gskinner.com, inc.
*
* Permission is hereby granted, free of charge, to any person
* obtaining a copy of this software and associated documentation
* files (the "Software"), to deal in the Software without
* restriction, including without limitation the rights to use,
* copy, modify, merge, publish, distribute, sublicense, and/or sell
* copies of the Software, and to permit persons to whom the
* Software is furnished to do so, subject to the following
* conditions:
*
* The above copyright notice and this permission notice shall be
* included in all copies or substantial portions of the Software.
*
* THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND,
* EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES
* OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
* NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT
* HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY,
* WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING
* FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR
* OTHER DEALINGS IN THE SOFTWARE.
*/

/**
 * @module CreateJS
 */

// namespace:
this.createjs = this.createjs||{};

/**
 * Adjust for a scaled stage to respect devicePixelRatio.
 *
 * @property {boolean} stageTransformable
 */
createjs.stageTransformable = true;

/**
 * Additional options when requesting 2D getContext.
 *
 * @property {Object} canvas2DOptions
 */
createjs.canvas2DOptions = {
    willReadFrequently: true
};

/**
 * Return the 2d drawing context with the gloabl options. Override `createjs.canvas2DOptions`
 * to customize the context options. See https://developer.mozilla.org/en-US/docs/Web/API/HTMLCanvasElement/getContext.
 *
 * @method get2DContext
 * @param {HTMLCanvasElement} canvas A canvas element. If null, a new canvas is created.
 * @return {RenderingContext} A 2d rendering context.
 */
createjs.get2DContext = function (canvas) {
    if (!canvas) {
        canvas = this._canvas || createjs.createCanvas ? createjs.createCanvas() : document.createElement("canvas");
        this._canvas = canvas;
    }
    if (canvas) {
        return canvas.getContext("2d", createjs.canvas2DOptions);
    }
    return null;
};

/**
 * Return the ratio between system pixel and logical pixel depth to account for high-resolution
 * screens (e.g. retina).
 * @method getDevicePixelRatio
 * @protected
 * @return {Number} The pixcel ratio.
 */
createjs.getDevicePixelRatio = function() {
    // To account for zoom, change to use deviceXDPI instead of systemXDPI
    if (window.screen.systemXDPI != null && window.screen.logicalXDPI != null && window.screen.systemXDPI > window.screen.logicalXDPI) {
        return window.screen.systemXDPI / window.screen.logicalXDPI;
    } else if (window.devicePixelRatio != null) {
        return window.devicePixelRatio;
    }
    return 1;
};
