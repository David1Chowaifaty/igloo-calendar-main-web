'use strict';

var index = require('./index-CHsnZg7P.js');
var airDatepicker = require('./air-datepicker-DE2VSLja.js');
var moment = require('./moment-CdViwxPQ.js');
var languageObserver = require('./language-observer-DKp37LIu.js');
var locales_store = require('./locales.store-B2fFyTsA.js');
var index$1 = require('./index-CLqkDPTC.js');
var t = require('./t-BjwWTtFs.js');
var masks = require('./masks-LHlHAjNc.js');
var v4 = require('./v4-_2BfiRUa.js');
var useTable = require('./useTable-B72azeN2.js');
var number = require('./number-BMeGhS9u.js');
var direction = require('./direction-DS7HCnfI.js');
var ApiClient = require('./ApiClient-C1DB9gUb.js');
var axios = require('./axios-EresIryl.js');
var InterceptorError = require('./InterceptorError-dgiPmI-5.js');
var languageSync = require('./language-sync-DDCaTeOs.js');
var locale_controller = require('./locale.controller-Cohk9iE0.js');
var utils = require('./utils-DmcKA6hy.js');
var ClickOutside = require('./ClickOutside-B4pBgua5.js');
var slot = require('./slot-Be3WCAWZ.js');
var irDate = require('./ir-date-C4wcNX1u.js');
var index$2 = require('./index-DtKMs5Q4.js');
var irInterceptor_store = require('./ir-interceptor.store-BSKJsViZ.js');
var pageServices_store = require('./page-services.store-Dfu0Le9F.js');
var languageInjector = require('./language-injector-BAyhgjk2.js');
var index$3 = require('./index-DDzMM_GH.js');
var debounce = require('./debounce-Be8tSGtB.js');
require('./_commonjsHelpers-BJu3ubxk.js');
require('./calendar-data-Dp6t9VwM.js');
require('./booking.dto-CoE7ybFw.js');
require('./type-CGs9vIqN.js');
require('./calendar-dates-BxDGM1ix.js');
require('./commonSchemas-BgpGBqQN.js');

const irAirDatePickerCss = () => `.air-datepicker-cell.-year-.-other-decade-,.air-datepicker-cell.-day-.-other-month-{color:var(--adp-color-other-month)}.air-datepicker-cell.-year-.-other-decade-:hover,.air-datepicker-cell.-day-.-other-month-:hover{color:var(--adp-color-other-month-hover)}.-disabled-.-focus-.air-datepicker-cell.-year-.-other-decade-,.-disabled-.-focus-.air-datepicker-cell.-day-.-other-month-{color:var(--adp-color-other-month)}.-selected-.air-datepicker-cell.-year-.-other-decade-,.-selected-.air-datepicker-cell.-day-.-other-month-{color:#fff;background:var(--adp-background-color-selected-other-month)}.-selected-.-focus-.air-datepicker-cell.-year-.-other-decade-,.-selected-.-focus-.air-datepicker-cell.-day-.-other-month-{background:var(--adp-background-color-selected-other-month-focused)}.-in-range-.air-datepicker-cell.-year-.-other-decade-,.-in-range-.air-datepicker-cell.-day-.-other-month-{background-color:var(--adp-background-color-in-range);color:var(--adp-color)}.-in-range-.-focus-.air-datepicker-cell.-year-.-other-decade-,.-in-range-.-focus-.air-datepicker-cell.-day-.-other-month-{background-color:var(--adp-background-color-in-range-focused)}.air-datepicker-cell.-year-.-other-decade-:empty,.air-datepicker-cell.-day-.-other-month-:empty{background:none;border:none}.air-datepicker-cell{border-radius:var(--adp-cell-border-radius);box-sizing:border-box;cursor:pointer;display:flex;position:relative;align-items:center;justify-content:center;z-index:1}.air-datepicker-cell.-focus-{background:var(--adp-cell-background-color-hover)}.air-datepicker-cell.-current-{color:var(--adp-color-current-date)}.air-datepicker-cell.-current-.-focus-{color:var(--adp-color)}.air-datepicker-cell.-current-.-in-range-{color:var(--adp-color-current-date)}.air-datepicker-cell.-disabled-{cursor:default;color:var(--adp-color-disabled)}.air-datepicker-cell.-disabled-.-focus-{color:var(--adp-color-disabled)}.air-datepicker-cell.-disabled-.-in-range-{color:var(--adp-color-disabled-in-range)}.air-datepicker-cell.-disabled-.-current-.-focus-{color:var(--adp-color-disabled)}.air-datepicker-cell.-in-range-{background:var(--adp-cell-background-color-in-range);border-radius:0}.air-datepicker-cell.-in-range-:hover,.air-datepicker-cell.-in-range-.-focus-{background:var(--adp-cell-background-color-in-range-hover)}.air-datepicker-cell.-range-from-{border:1px solid var(--adp-cell-border-color-in-range);background-color:var(--adp-cell-background-color-in-range);border-radius:var(--adp-cell-border-radius) 0 0 var(--adp-cell-border-radius)}.air-datepicker-cell.-range-to-{border:1px solid var(--adp-cell-border-color-in-range);background-color:var(--adp-cell-background-color-in-range);border-radius:0 var(--adp-cell-border-radius) var(--adp-cell-border-radius) 0}.air-datepicker-cell.-range-to-.-range-from-{border-radius:var(--adp-cell-border-radius)}.air-datepicker-cell.-selected-{color:#fff;border:none;background:var(--adp-cell-background-color-selected)}.air-datepicker-cell.-selected-.-current-{color:#fff;background:var(--adp-cell-background-color-selected)}.air-datepicker-cell.-selected-.-focus-{background:var(--adp-cell-background-color-selected-hover)}.air-datepicker-body{transition:all var(--adp-transition-duration) var(--adp-transition-ease)}.air-datepicker-body.-hidden-{display:none}.air-datepicker-body--day-names{display:grid;grid-template-columns:repeat(7, var(--adp-day-cell-width));margin:8px 0 3px}.air-datepicker-body--day-name{color:var(--adp-day-name-color);display:flex;align-items:center;justify-content:center;flex:1;text-align:center;text-transform:uppercase;font-size:.8em}.air-datepicker-body--day-name.-clickable-{cursor:pointer}.air-datepicker-body--day-name.-clickable-:hover{color:var(--adp-day-name-color-hover)}.air-datepicker-body--cells{display:grid}.air-datepicker-body--cells.-days-{grid-template-columns:repeat(7, var(--adp-day-cell-width));grid-auto-rows:var(--adp-day-cell-height)}.air-datepicker-body--cells.-months-{grid-template-columns:repeat(3, 1fr);grid-auto-rows:var(--adp-month-cell-height)}.air-datepicker-body--cells.-years-{grid-template-columns:repeat(4, 1fr);grid-auto-rows:var(--adp-year-cell-height)}.air-datepicker-nav{display:flex;justify-content:space-between;border-bottom:1px solid var(--adp-border-color-inner);min-height:var(--adp-nav-height);padding:var(--adp-padding);box-sizing:content-box}.-only-timepicker- .air-datepicker-nav{display:none}.air-datepicker-nav--title,.air-datepicker-nav--action{display:flex;cursor:pointer;align-items:center;justify-content:center}.air-datepicker-nav--action{width:var(--adp-nav-action-size);border-radius:var(--adp-border-radius);-webkit-user-select:none;-moz-user-select:none;user-select:none}.air-datepicker-nav--action:hover{background:var(--adp-background-color-hover)}.air-datepicker-nav--action:active{background:var(--adp-background-color-active)}.air-datepicker-nav--action.-disabled-{visibility:hidden}.air-datepicker-nav--action svg{width:32px;height:32px}.air-datepicker-nav--action path{fill:none;stroke:var(--adp-nav-arrow-color);stroke-width:2px}.air-datepicker-nav--title{border-radius:var(--adp-border-radius);padding:0 8px}.air-datepicker-nav--title i{font-style:normal;color:var(--adp-nav-color-secondary);margin-left:.3em}.air-datepicker-nav--title:hover{background:var(--adp-background-color-hover)}.air-datepicker-nav--title:active{background:var(--adp-background-color-active)}.air-datepicker-nav--title.-disabled-{cursor:default;background:none}.air-datepicker-buttons{display:grid;grid-auto-columns:1fr;grid-auto-flow:column}.air-datepicker-button{display:inline-flex;color:var(--adp-btn-color);border-radius:var(--adp-btn-border-radius);cursor:pointer;height:var(--adp-btn-height);border:none;background:rgba(255,255,255,0)}.air-datepicker-button:hover{color:var(--adp-btn-color-hover);background:var(--adp-btn-background-color-hover)}.air-datepicker-button:focus{color:var(--adp-btn-color-hover);background:var(--adp-btn-background-color-hover);outline:none}.air-datepicker-button:active{background:var(--adp-btn-background-color-active)}.air-datepicker-button span{outline:none;display:flex;align-items:center;justify-content:center;width:100%;height:100%}.air-datepicker-time{display:grid;grid-template-columns:max-content 1fr;grid-column-gap:12px;align-items:center;position:relative;padding:0 var(--adp-time-padding-inner)}.-only-timepicker- .air-datepicker-time{border-top:none}.air-datepicker-time--current{display:flex;align-items:center;flex:1;font-size:14px;text-align:center}.air-datepicker-time--current-colon{margin:0 2px 3px;line-height:1}.air-datepicker-time--current-hours,.air-datepicker-time--current-minutes{line-height:1;font-size:19px;font-family:"Century Gothic",CenturyGothic,AppleGothic,sans-serif;position:relative;z-index:1}.air-datepicker-time--current-hours:after,.air-datepicker-time--current-minutes:after{content:"";background:var(--adp-background-color-hover);border-radius:var(--adp-border-radius);position:absolute;left:-2px;top:-3px;right:-2px;bottom:-2px;z-index:-1;opacity:0}.air-datepicker-time--current-hours.-focus-:after,.air-datepicker-time--current-minutes.-focus-:after{opacity:1}.air-datepicker-time--current-ampm{text-transform:uppercase;align-self:flex-end;color:var(--adp-time-day-period-color);margin-left:6px;font-size:11px;margin-bottom:1px}.air-datepicker-time--row{display:flex;align-items:center;font-size:11px;height:17px;background:linear-gradient(to right, var(--adp-time-track-color), var(--adp-time-track-color)) left 50%/100% var(--adp-time-track-height) no-repeat}.air-datepicker-time--row:first-child{margin-bottom:4px}.air-datepicker-time--row input[type=range]{background:none;cursor:pointer;flex:1;height:100%;width:100%;padding:0;margin:0;-webkit-appearance:none}.air-datepicker-time--row input[type=range]::-webkit-slider-thumb{-webkit-appearance:none}.air-datepicker-time--row input[type=range]::-ms-tooltip{display:none}.air-datepicker-time--row input[type=range]:hover::-webkit-slider-thumb{border-color:var(--adp-time-track-color-hover)}.air-datepicker-time--row input[type=range]:hover::-moz-range-thumb{border-color:var(--adp-time-track-color-hover)}.air-datepicker-time--row input[type=range]:hover::-ms-thumb{border-color:var(--adp-time-track-color-hover)}.air-datepicker-time--row input[type=range]:focus{outline:none}.air-datepicker-time--row input[type=range]:focus::-webkit-slider-thumb{background:var(--adp-cell-background-color-selected);border-color:var(--adp-cell-background-color-selected)}.air-datepicker-time--row input[type=range]:focus::-moz-range-thumb{background:var(--adp-cell-background-color-selected);border-color:var(--adp-cell-background-color-selected)}.air-datepicker-time--row input[type=range]:focus::-ms-thumb{background:var(--adp-cell-background-color-selected);border-color:var(--adp-cell-background-color-selected)}.air-datepicker-time--row input[type=range]::-webkit-slider-thumb{box-sizing:border-box;height:12px;width:12px;border-radius:3px;border:1px solid var(--adp-time-track-color);background:#fff;cursor:pointer;-webkit-transition:background var(--adp-transition-duration);transition:background var(--adp-transition-duration)}.air-datepicker-time--row input[type=range]::-moz-range-thumb{box-sizing:border-box;height:12px;width:12px;border-radius:3px;border:1px solid var(--adp-time-track-color);background:#fff;cursor:pointer;-moz-transition:background var(--adp-transition-duration);transition:background var(--adp-transition-duration)}.air-datepicker-time--row input[type=range]::-ms-thumb{box-sizing:border-box;height:12px;width:12px;border-radius:3px;border:1px solid var(--adp-time-track-color);background:#fff;cursor:pointer;-ms-transition:background var(--adp-transition-duration);transition:background var(--adp-transition-duration)}.air-datepicker-time--row input[type=range]::-webkit-slider-thumb{margin-top:calc(var(--adp-time-thumb-size)/2*-1)}.air-datepicker-time--row input[type=range]::-webkit-slider-runnable-track{border:none;height:var(--adp-time-track-height);cursor:pointer;color:rgba(0,0,0,0);background:rgba(0,0,0,0)}.air-datepicker-time--row input[type=range]::-moz-range-track{border:none;height:var(--adp-time-track-height);cursor:pointer;color:rgba(0,0,0,0);background:rgba(0,0,0,0)}.air-datepicker-time--row input[type=range]::-ms-track{border:none;height:var(--adp-time-track-height);cursor:pointer;color:rgba(0,0,0,0);background:rgba(0,0,0,0)}.air-datepicker-time--row input[type=range]::-ms-fill-lower{background:rgba(0,0,0,0)}.air-datepicker-time--row input[type=range]::-ms-fill-upper{background:rgba(0,0,0,0)}.air-datepicker{--adp-font-family:-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif, "Apple Color Emoji", "Segoe UI Emoji", "Segoe UI Symbol";--adp-font-size:14px;--adp-width:246px;--adp-z-index:100;--adp-padding:4px;--adp-grid-areas:"nav" "body" "timepicker" "buttons";--adp-transition-duration:.3s;--adp-transition-ease:ease-out;--adp-transition-offset:8px;--adp-background-color:#fff;--adp-background-color-hover:#f0f0f0;--adp-background-color-active:#eaeaea;--adp-background-color-in-range:rgba(92, 196, 239, .1);--adp-background-color-in-range-focused:rgba(92, 196, 239, .2);--adp-background-color-selected-other-month-focused:#8ad5f4;--adp-background-color-selected-other-month:#a2ddf6;--adp-color:#4a4a4a;--adp-color-secondary:#9c9c9c;--adp-accent-color:#4eb5e6;--adp-color-current-date:var(--adp-accent-color);--adp-color-other-month:#dedede;--adp-color-disabled:#aeaeae;--adp-color-disabled-in-range:#939393;--adp-color-other-month-hover:#c5c5c5;--adp-border-color:#dbdbdb;--adp-border-color-inner:#efefef;--adp-border-radius:4px;--adp-border-color-inline:#d7d7d7;--adp-nav-height:32px;--adp-nav-arrow-color:var(--adp-color-secondary);--adp-nav-action-size:32px;--adp-nav-color-secondary:var(--adp-color-secondary);--adp-day-name-color:#ff9a19;--adp-day-name-color-hover:#8ad5f4;--adp-day-cell-width:1fr;--adp-day-cell-height:32px;--adp-month-cell-height:42px;--adp-year-cell-height:56px;--adp-pointer-size:10px;--adp-poiner-border-radius:2px;--adp-pointer-offset:14px;--adp-cell-border-radius:4px;--adp-cell-background-color-hover:var(--adp-background-color-hover);--adp-cell-background-color-selected:#5cc4ef;--adp-cell-background-color-selected-hover:#45bced;--adp-cell-background-color-in-range:rgba(92, 196, 239, 0.1);--adp-cell-background-color-in-range-hover:rgba(92, 196, 239, 0.2);--adp-cell-border-color-in-range:var(--adp-cell-background-color-selected);--adp-btn-height:32px;--adp-btn-color:var(--adp-accent-color);--adp-btn-color-hover:var(--adp-color);--adp-btn-border-radius:var(--adp-border-radius);--adp-btn-background-color-hover:var(--adp-background-color-hover);--adp-btn-background-color-active:var(--adp-background-color-active);--adp-time-track-height:1px;--adp-time-track-color:#dedede;--adp-time-track-color-hover:#b1b1b1;--adp-time-thumb-size:12px;--adp-time-padding-inner:10px;--adp-time-day-period-color:var(--adp-color-secondary);--adp-mobile-font-size:16px;--adp-mobile-nav-height:40px;--adp-mobile-width:320px;--adp-mobile-day-cell-height:38px;--adp-mobile-month-cell-height:48px;--adp-mobile-year-cell-height:64px}.air-datepicker-overlay{--adp-overlay-background-color:rgba(0, 0, 0, .3);--adp-overlay-transition-duration:.3s;--adp-overlay-transition-ease:ease-out;--adp-overlay-z-index:99}.air-datepicker{background:var(--adp-background-color);border:1px solid var(--adp-border-color);box-shadow:0 4px 12px rgba(0,0,0,.15);border-radius:var(--adp-border-radius);box-sizing:content-box;display:grid;grid-template-columns:1fr;grid-template-rows:repeat(4, max-content);grid-template-areas:var(--adp-grid-areas);font-family:var(--adp-font-family),sans-serif;font-size:var(--adp-font-size);color:var(--adp-color);width:var(--adp-width);position:absolute;transition:opacity var(--adp-transition-duration) var(--adp-transition-ease),transform var(--adp-transition-duration) var(--adp-transition-ease);z-index:var(--adp-z-index)}.air-datepicker:not(.-custom-position-){opacity:0}.air-datepicker.-from-top-{transform:translateY(calc(var(--adp-transition-offset) * -1))}.air-datepicker.-from-right-{transform:translateX(var(--adp-transition-offset))}.air-datepicker.-from-bottom-{transform:translateY(var(--adp-transition-offset))}.air-datepicker.-from-left-{transform:translateX(calc(var(--adp-transition-offset) * -1))}.air-datepicker.-active-:not(.-custom-position-){transform:translate(0, 0);opacity:1}.air-datepicker.-active-.-custom-position-{transition:none}.air-datepicker.-inline-{border-color:var(--adp-border-color-inline);box-shadow:none;position:static;left:auto;right:auto;opacity:1;transform:none}.air-datepicker.-inline- .air-datepicker--pointer{display:none}.air-datepicker.-is-mobile-{--adp-font-size:var(--adp-mobile-font-size);--adp-day-cell-height:var(--adp-mobile-day-cell-height);--adp-month-cell-height:var(--adp-mobile-month-cell-height);--adp-year-cell-height:var(--adp-mobile-year-cell-height);--adp-nav-height:var(--adp-mobile-nav-height);--adp-nav-action-size:var(--adp-mobile-nav-height);position:fixed;width:var(--adp-mobile-width);border:none}.air-datepicker.-is-mobile- *{-webkit-tap-highlight-color:rgba(0,0,0,0)}.air-datepicker.-is-mobile- .air-datepicker--pointer{display:none}.air-datepicker.-is-mobile-:not(.-custom-position-){transform:translate(-50%, calc(-50% + var(--adp-transition-offset)))}.air-datepicker.-is-mobile-.-active-:not(.-custom-position-){transform:translate(-50%, -50%)}.air-datepicker.-custom-position-{transition:none}.air-datepicker-global-container{position:absolute;left:0;top:0}.air-datepicker--pointer{--pointer-half-size:calc(var(--adp-pointer-size) / 2);position:absolute;width:var(--adp-pointer-size);height:var(--adp-pointer-size);z-index:-1}.air-datepicker--pointer:after{content:"";position:absolute;background:#fff;border-top:1px solid var(--adp-border-color-inline);border-right:1px solid var(--adp-border-color-inline);border-top-right-radius:var(--adp-poiner-border-radius);width:var(--adp-pointer-size);height:var(--adp-pointer-size);box-sizing:border-box}.-top-left- .air-datepicker--pointer,.-top-center- .air-datepicker--pointer,.-top-right- .air-datepicker--pointer,[data-popper-placement^=top] .air-datepicker--pointer{top:calc(100% - var(--pointer-half-size) + 1px)}.-top-left- .air-datepicker--pointer:after,.-top-center- .air-datepicker--pointer:after,.-top-right- .air-datepicker--pointer:after,[data-popper-placement^=top] .air-datepicker--pointer:after{transform:rotate(135deg)}.-right-top- .air-datepicker--pointer,.-right-center- .air-datepicker--pointer,.-right-bottom- .air-datepicker--pointer,[data-popper-placement^=right] .air-datepicker--pointer{right:calc(100% - var(--pointer-half-size) + 1px)}.-right-top- .air-datepicker--pointer:after,.-right-center- .air-datepicker--pointer:after,.-right-bottom- .air-datepicker--pointer:after,[data-popper-placement^=right] .air-datepicker--pointer:after{transform:rotate(225deg)}.-bottom-left- .air-datepicker--pointer,.-bottom-center- .air-datepicker--pointer,.-bottom-right- .air-datepicker--pointer,[data-popper-placement^=bottom] .air-datepicker--pointer{bottom:calc(100% - var(--pointer-half-size) + 1px)}.-bottom-left- .air-datepicker--pointer:after,.-bottom-center- .air-datepicker--pointer:after,.-bottom-right- .air-datepicker--pointer:after,[data-popper-placement^=bottom] .air-datepicker--pointer:after{transform:rotate(315deg)}.-left-top- .air-datepicker--pointer,.-left-center- .air-datepicker--pointer,.-left-bottom- .air-datepicker--pointer,[data-popper-placement^=left] .air-datepicker--pointer{left:calc(100% - var(--pointer-half-size) + 1px)}.-left-top- .air-datepicker--pointer:after,.-left-center- .air-datepicker--pointer:after,.-left-bottom- .air-datepicker--pointer:after,[data-popper-placement^=left] .air-datepicker--pointer:after{transform:rotate(45deg)}.-top-left- .air-datepicker--pointer,.-bottom-left- .air-datepicker--pointer{left:var(--adp-pointer-offset)}.-top-right- .air-datepicker--pointer,.-bottom-right- .air-datepicker--pointer{right:var(--adp-pointer-offset)}.-top-center- .air-datepicker--pointer,.-bottom-center- .air-datepicker--pointer{left:calc(50% - var(--adp-pointer-size)/2)}.-left-top- .air-datepicker--pointer,.-right-top- .air-datepicker--pointer{top:var(--adp-pointer-offset)}.-left-bottom- .air-datepicker--pointer,.-right-bottom- .air-datepicker--pointer{bottom:var(--adp-pointer-offset)}.-left-center- .air-datepicker--pointer,.-right-center- .air-datepicker--pointer{top:calc(50% - var(--adp-pointer-size)/2)}.air-datepicker--navigation{grid-area:nav}.air-datepicker--content{box-sizing:content-box;padding:var(--adp-padding);grid-area:body}.-only-timepicker- .air-datepicker--content{display:none}.air-datepicker--time{grid-area:timepicker}.air-datepicker--buttons{grid-area:buttons}.air-datepicker--buttons,.air-datepicker--time{padding:var(--adp-padding);border-top:1px solid var(--adp-border-color-inner)}.air-datepicker-overlay{position:fixed;background:var(--adp-overlay-background-color);left:0;top:0;width:0;height:0;opacity:0;transition:opacity var(--adp-overlay-transition-duration) var(--adp-overlay-transition-ease),left 0s,height 0s,width 0s;transition-delay:0s,var(--adp-overlay-transition-duration),var(--adp-overlay-transition-duration),var(--adp-overlay-transition-duration);z-index:var(--adp-overlay-z-index)}.air-datepicker-overlay.-active-{opacity:1;width:100%;height:100%;transition:opacity var(--adp-overlay-transition-duration) var(--adp-overlay-transition-ease),height 0s,width 0s}:dir(rtl) .air-datepicker-nav--action svg{scale:-1 1}:dir(rtl) .air-datepicker-nav--title i{margin-left:0;margin-right:0.3em}:dir(rtl) .air-datepicker-time--current-ampm{margin-left:0;margin-right:6px}:host{display:block}.custom-date-picker__calendar{--adp-padding:1rem;}.air-datepicker-cell{color:var(--wa-color-text-normal);transition-property:background, border, box-shadow, color;transition-duration:var(--wa-transition-fast);transition-timing-function:var(--wa-transition-easing)}.air-datepicker-cell.-current-.-focus-{color:var(--wa-color-brand-fill-loud)}.air-datepicker-cell.-focus-{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet))}.air-datepicker-cell.-disabled-{cursor:not-allowed !important;text-decoration:line-through;opacity:0.5}.air-datepicker-cell.-disabled-.-focus-{background:var(--wa-color-surface-default)}`;

/** Loaders are dynamic `import()`s so a page only ever downloads the locale packs it actually uses. */
const localeLoaders = {
    en: () => Promise.resolve().then(function () { return require('./en-DgGChApB.js'); }).then(function (n) { return n.en; }),
    ar: () => Promise.resolve().then(function () { return require('./ar-B-n6-52-.js'); }).then(function (n) { return n.ar; }),
    fr: () => Promise.resolve().then(function () { return require('./fr--iQzTO3c.js'); }).then(function (n) { return n.fr; }),
};
/** Module-level cache: shared across every `ir-air-date-picker` instance, loaded at most once per locale. */
const localeCache = new Map();
async function loadLocale(lang) {
    const cached = localeCache.get(lang);
    if (cached)
        return cached;
    const { default: locale } = await localeLoaders[lang]();
    localeCache.set(lang, locale);
    return locale;
}
const IrAirDatePicker = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.dateChanged = index.createEvent(this, "dateChanged", 7);
        this.datePickerFocus = index.createEvent(this, "datePickerFocus", 7);
        this.datePickerBlur = index.createEvent(this, "datePickerBlur", 7);
    }
    get el() { return index.getElement(this); }
    /** Not wired to the picker. Accepted only for API parity with `ir-date-select`, which forwards all of its props. */
    withClear;
    /** Not wired to the picker (this component renders no input). Forwarded by `ir-date-select` for API parity. */
    placeholder;
    /** Not wired to the picker (this component renders no input). Forwarded by `ir-date-select` for API parity. */
    label;
    /**
     * Pre-selected dates for multi-select/range mode. Takes precedence over `date`
     * at initialization, and is re-applied through the `dates` watcher on change.
     */
    dates;
    /**
     * Not wired to the picker: the calendar is always created with `inline: true`
     * (visibility is controlled by the parent `ir-date-select` popup).
     */
    inline = false;
    /**
     * The selected date (single-select mode). Mutable: the component writes the latest
     * selection back into it from `onSelect`, and the parent can set it to move the
     * calendar selection programmatically (applied silently, no `dateChanged` emitted).
     */
    date = null;
    /** `true` for unlimited multi-select, or a number for a fixed max. Passed to AirDatepicker at init only. */
    multipleDates = false;
    /** Enables range selection (start + end). Passed to AirDatepicker at init only. */
    range = false;
    /** Display format for the picker (AirDatepicker format tokens, not moment tokens). Passed at init only. */
    dateFormat = 'yyyy-MM-dd';
    /** Enables the timepicker. Also switches `isSameDates` comparisons from day precision to minute precision. */
    timepicker = false;
    /** Earliest selectable date. Reactive: changes call `datePicker.update()` while preserving the current selection. */
    minDate;
    /** Latest selectable date. Reactive: changes call `datePicker.update()` while preserving the current selection. */
    maxDate;
    /** Not wired to the picker. Forwarded by `ir-date-select` (which handles disabling interaction itself). */
    disabled = false;
    /** Passed to AirDatepicker at init only. Has no visual effect on an inline calendar; the parent popup handles closing. */
    autoClose = true;
    /** Shows days from the previous/next month in the current view. Passed at init only. */
    showOtherMonths = true;
    /** Allows selecting the previous/next-month days shown in the current view. Passed at init only. */
    selectOtherMonths = true;
    /** Not wired to the picker. Forwarded by `ir-date-select` (trigger rendering is the parent's concern). */
    customPicker = false;
    /** Optional element AirDatepicker appends its calendar to (for positioning/styling). Defaults to the host. */
    container;
    /**
     * If `true`, a `date` prop change destroys and rebuilds the AirDatepicker instance
     * instead of calling `selectDate`. Use only when the picker must fully re-initialize;
     * rebuilding on every change is expensive.
     */
    forceDestroyOnUpdate = false;
    /**
     * If `true`, emits `dateChanged` with null values when the selection is cleared.
     * Otherwise clear-events are swallowed.
     */
    emitEmptyDate = false;
    /** Not wired to the picker. Forwarded by `ir-date-select` for API parity. */
    triggerContainerStyle = '';
    /**
     * Emitted when the user picks a date in the calendar (never for silent, prop-driven updates).
     * `start`/`end` are equal in single-select mode; `dates` holds every selected date as `YYYY-MM-DD`.
     */
    dateChanged;
    /** Emitted when the AirDatepicker reports `onShow`. */
    datePickerFocus;
    /** Emitted when the AirDatepicker reports `onHide`. */
    datePickerBlur;
    /**
     * The current selection, normalized to a Moment. Used as the comparison baseline so
     * prop updates that match the existing selection don't touch the picker.
     * Deliberately a plain field, not `@State`: this component renders `null`, so
     * state-driven re-renders would be pure overhead.
     */
    currentDate = null;
    /** The AirDatepicker instance. `undefined` until `componentDidLoad` and after disconnect. */
    datePicker;
    /** Language currently applied to the picker, tracked so `handleLangChange` can detect real changes. */
    currentLang = this.normalizeLang(languageObserver.LanguageObserver.getLang());
    /** Unsubscribes this instance from `LanguageObserver`. */
    unsubscribeLang;
    componentWillLoad() {
        // A `lang` subtree (see `locale-scope.ts`) pins the picker to its language instead of `<html lang>`.
        this.currentLang = this.normalizeLang(locales_store.getLocalLanguage(this.el) ?? languageObserver.LanguageObserver.getLang());
        if (this.date) {
            this.currentDate = this.toMoment(this.date);
        }
    }
    componentDidLoad() {
        this.initializeDatepicker();
        this.unsubscribeLang = languageObserver.LanguageObserver.subscribe(lang => this.handleLangChange(lang));
    }
    disconnectedCallback() {
        this.unsubscribeLang?.();
        this.unsubscribeLang = undefined;
        this.datePicker?.destroy?.();
        this.datePicker = undefined;
    }
    /** Applies external `date` changes to the calendar, skipping same-day (or same-minute) no-ops. */
    datePropChanged(newDate, oldDate) {
        if (this.isSameDates(newDate, oldDate))
            return;
        this.updatePickerDate(newDate);
    }
    minDatePropChanged(newVal, oldVal) {
        if (!this.datePicker || this.isSameDates(newVal, oldVal))
            return;
        // update() re-applies opts.selectedDates (the initial selection), so pass the current one to keep it
        this.datePicker.update({ minDate: this.toMoment(newVal)?.format('YYYY-MM-DD'), selectedDates: [...this.datePicker.selectedDates] }, { silent: true });
    }
    maxDatePropChanged(newVal, oldVal) {
        if (!this.datePicker || this.isSameDates(newVal, oldVal))
            return;
        this.datePicker.update({ maxDate: this.toMoment(newVal)?.format('YYYY-MM-DD'), selectedDates: [...this.datePicker.selectedDates] }, { silent: true });
    }
    /** Applies external `dates` (multi/range) changes, skipping value-equal lists. */
    datesPropChanged(newDates = [], oldDates = []) {
        if (this.areDateListsEqual(newDates, oldDates))
            return;
        this.updatePickerDates(newDates);
    }
    /** Clears the calendar selection. Not silent: fires `onSelect` with an empty value (see `emitEmptyDate`). */
    async clearDatePicker() {
        this.datePicker?.clear();
    }
    /**
     * Force-resyncs the calendar to the given (or current) value, bypassing the equality
     * checks the watchers perform. Escape hatch for parents whose prop value didn't change
     * but whose picker drifted (e.g. after a silent internal clear). Always silent.
     */
    async syncSelection(options) {
        if (Array.isArray(options?.dates) || this.range) {
            const list = Array.isArray(options?.dates) ? options.dates : this.dates;
            this.forceSyncPickerDates(list ?? []);
            return;
        }
        const nextDate = options?.date !== undefined ? options.date : this.date;
        this.forceSyncPickerDate(nextDate ?? null);
    }
    // ── Moment helpers ────────────────────────────────────────────────────────
    /**
     * Normalizes any accepted date input to a valid Moment, or `null`.
     * Parse order: strict `YYYY-MM-DD` → strict ISO-8601 → loose fallback,
     * so canonical app dates never hit moment's slow/ambiguous loose parser.
     */
    toMoment(value) {
        if (!value)
            return null;
        if (moment.hooks.isMoment(value))
            return value.isValid() ? value : null;
        const strict = moment.hooks(value, 'YYYY-MM-DD', true);
        if (strict.isValid())
            return strict;
        const iso = moment.hooks(value, moment.hooks.ISO_8601, true);
        if (iso.isValid())
            return iso;
        const loose = moment.hooks(value);
        return loose.isValid() ? loose : null;
    }
    /** Normalizes a list of date inputs, dropping unparseable entries. */
    toMoments(values) {
        if (!Array.isArray(values) || values.length === 0)
            return [];
        return values.map(v => this.toMoment(v)).filter((m) => m !== null);
    }
    /**
     * Value-equality for two date inputs at day precision (minute precision when
     * `timepicker` is on). Unparseable values are never equal to anything.
     */
    isSameDates(d1, d2) {
        if (!d1 && !d2)
            return true;
        if (!d1 || !d2)
            return false;
        const m1 = this.toMoment(d1);
        const m2 = this.toMoment(d2);
        if (!m1 || !m2)
            return false;
        return m1.isSame(m2, this.timepicker ? 'minute' : 'date');
    }
    /** Order-sensitive value-equality for two date lists (empty and missing lists are equal). */
    areDateListsEqual(first, second) {
        if (!first?.length && !second?.length)
            return true;
        if (!first || !second || first.length !== second.length)
            return false;
        return first.every((v, i) => this.isSameDates(v, second[i]));
    }
    // ── Picker state management ───────────────────────────────────────────────
    /**
     * Pushes a single-date value into the calendar without emitting `dateChanged`.
     * Clears on `null`/unparseable input; otherwise selects the day (or rebuilds the
     * whole instance when `forceDestroyOnUpdate` is set).
     */
    updatePickerDate(newDate) {
        const m = this.toMoment(newDate);
        if (!m) {
            this.datePicker?.clear({ silent: true });
            this.currentDate = null;
            return;
        }
        if (!this.isSameDates(this.currentDate, m)) {
            this.currentDate = m;
            if (this.forceDestroyOnUpdate) {
                this.datePicker?.destroy();
                this.datePicker = undefined;
                this.initializeDatepicker();
            }
            else {
                this.datePicker?.selectDate(m.format('YYYY-MM-DD'), { silent: true });
            }
        }
    }
    /** Replaces the calendar's multi/range selection without emitting `dateChanged`. */
    updatePickerDates(nextDates = []) {
        if (!this.datePicker)
            return;
        const moments = this.toMoments(nextDates);
        this.datePicker.clear({ silent: true });
        if (moments.length > 0) {
            this.datePicker.selectDate(moments.map(m => m.format('YYYY-MM-DD')), { silent: true });
            this.currentDate = moments[0];
            return;
        }
        this.currentDate = null;
        this.date = null;
    }
    /**
     * Unconditional single-date resync used by `syncSelection`: clears, re-selects, and
     * writes back `currentDate`/`date`. Before the picker exists it just stores the value
     * so `initializeDatepicker` picks it up.
     */
    forceSyncPickerDate(nextDate) {
        const m = this.toMoment(nextDate);
        if (!this.datePicker) {
            this.currentDate = m;
            this.date = m;
            return;
        }
        this.datePicker.clear({ silent: true });
        if (!m) {
            this.currentDate = null;
            this.date = null;
            return;
        }
        this.datePicker.selectDate(m.format('YYYY-MM-DD'), { silent: true });
        this.currentDate = m;
        this.date = m;
    }
    /** Unconditional multi/range resync used by `syncSelection`. Mirrors `forceSyncPickerDate`. */
    forceSyncPickerDates(nextDates = []) {
        const moments = this.toMoments(nextDates);
        if (!this.datePicker) {
            this.currentDate = moments[0] ?? null;
            this.date = moments[0] ?? null;
            return;
        }
        this.datePicker.clear({ silent: true });
        if (moments.length > 0) {
            this.datePicker.selectDate(moments.map(m => m.format('YYYY-MM-DD')), { silent: true });
        }
        this.currentDate = moments[0] ?? null;
        this.date = moments[0] ?? null;
    }
    /**
     * AirDatepicker `onSelect` handler — the only path that emits `dateChanged`.
     * Writes the selection back into `currentDate`/`date` so the watchers treat the
     * parent's echoed prop update as a no-op.
     */
    handleDateSelect(date) {
        const dates = (Array.isArray(date) ? date : date ? [date] : []).filter(Boolean);
        if (!dates.length) {
            if (this.emitEmptyDate) {
                this.dateChanged.emit({ start: null, end: null, dates: [] });
            }
            this.currentDate = null;
            this.date = null;
            return;
        }
        const startMoment = moment.hooks(dates[0]);
        const endMoment = this.range && dates.length > 1 ? moment.hooks(dates[1]) : startMoment;
        this.currentDate = startMoment;
        this.date = startMoment;
        this.dateChanged.emit({
            start: startMoment,
            end: endMoment,
            dates: dates.map(d => moment.hooks(d).format('YYYY-MM-DD')),
        });
    }
    /** Normalizes an `<html lang>` value to one of the packs we ship; unrecognized/missing values fall back to `en`. */
    normalizeLang(lang) {
        const value = (lang ?? 'en').toLowerCase();
        return value === 'ar' || value === 'fr' ? value : 'en';
    }
    /** `LanguageObserver` callback: live-swaps the calendar's locale, preserving the current selection. */
    async handleLangChange(lang) {
        if (locales_store.getLocalLanguage(this.el))
            return;
        const nextLang = this.normalizeLang(lang);
        if (nextLang === this.currentLang || !this.datePicker)
            return;
        this.currentLang = nextLang;
        const locale = await loadLocale(nextLang);
        if (!this.datePicker)
            return;
        this.datePicker.update({ locale, selectedDates: [...this.datePicker.selectedDates] }, { silent: true });
    }
    /**
     * Creates the inline AirDatepicker on the host element (idempotent), seeding the
     * selection from `dates` (preferred) or `currentDate`, then applies the Web Awesome
     * theme via CSS custom properties on the generated calendar element.
     */
    async initializeDatepicker() {
        if (this.datePicker)
            return;
        const preselectedMoments = this.toMoments(this.dates);
        const selectedDates = preselectedMoments.length > 0 ? preselectedMoments.map(m => m.format('YYYY-MM-DD')) : this.currentDate ? [this.currentDate.format('YYYY-MM-DD')] : [];
        const locale = await loadLocale(this.currentLang);
        if (this.datePicker)
            return;
        this.datePicker = new airDatepicker.AirDatepicker(this.el, {
            container: this.container,
            inline: true,
            selectedDates,
            multipleDates: this.multipleDates,
            range: this.range,
            dateFormat: this.dateFormat,
            timepicker: this.timepicker,
            minDate: this.toMoment(this.minDate)?.format('YYYY-MM-DD'),
            maxDate: this.toMoment(this.maxDate)?.format('YYYY-MM-DD'),
            autoClose: this.autoClose,
            locale,
            showOtherMonths: this.showOtherMonths,
            selectOtherMonths: this.selectOtherMonths,
            onHide: () => this.datePickerBlur.emit(),
            onShow: () => this.datePickerFocus.emit(),
            onSelect: ({ date }) => this.handleDateSelect(date),
        });
        const datepickerEl = this.datePicker.$datepicker;
        if (!datepickerEl)
            return;
        datepickerEl.classList.add('ir-custom-date-picker__calendar');
        datepickerEl.classList.add('custom-date-picker__calendar');
        datepickerEl.style.borderWidth = '0px';
        datepickerEl.style.setProperty('--adp-cell-background-color-selected', 'var(--wa-color-brand-fill-loud)');
        datepickerEl.style.setProperty('--adp-cell-background-color-selected-hover', 'var(--wa-color-brand-fill-loud)');
        datepickerEl.style.setProperty('--adp-background-color-selected-other-month', 'var(--wa-color-brand-fill-normal)');
        datepickerEl.style.setProperty('--adp-background-color-selected-other-month-focused', 'var(--wa-color-brand-fill-loud)');
        datepickerEl.style.setProperty('--adp-accent-color', 'var(--wa-color-brand-fill-loud)');
        datepickerEl.style.setProperty('--adp-background-color', 'var(--wa-color-surface-default,white)');
        datepickerEl.style.setProperty('--adp-day-name-color', 'lab(48.496% 0 0)');
        datepickerEl.style.setProperty('--adp-padding', '0px 0px 0.5rem 0px', 'important');
        datepickerEl.style.setProperty('--adp-border-color-inner', 'transparent', 'important');
        datepickerEl.style.setProperty('--adp-color-other-month-hover', 'var(--wa-color-text-normal)', 'important');
    }
    /** Headless: the calendar DOM is injected by AirDatepicker, not Stencil. */
    render() {
        return null;
    }
    static get watchers() { return {
        "date": [{
                "datePropChanged": 0
            }],
        "minDate": [{
                "minDatePropChanged": 0
            }],
        "maxDate": [{
                "maxDatePropChanged": 0
            }],
        "dates": [{
                "datesPropChanged": 0
            }]
    }; }
};
IrAirDatePicker.style = irAirDatePickerCss();

/** Predefined label for a country's second administrative level, e.g. "Governorate" or "State". */
const LevelTwoNamingSchema = index$1.libExports.z.object({
    code: index$1.libExports.z.string().nonempty(),
    description: index$1.libExports.z.string(),
});
const CountryCurrencySchema = index$1.libExports.z.object({
    id: index$1.libExports.z.number(),
    code: index$1.libExports.z.string().nonempty(),
});
const LatitudeSchema = index$1.libExports.z.number().min(-90).max(90);
const LongitudeSchema = index$1.libExports.z.number().min(-180).max(180);
/** Point of interest fields, before the "at least one type" rule. Use it for per-field validation. */
const PoiBaseSchema = index$1.libExports.z.object({
    /** Negative until the country has been saved. */
    id: index$1.libExports.z.number().default(-1),
    name: index$1.libExports.z.string().trim().nonempty(),
    latitude: LatitudeSchema,
    longitude: LongitudeSchema,
    is_pickup_location: index$1.libExports.z.boolean(),
    /** Marks an area that includes hotels. */
    is_area: index$1.libExports.z.boolean(),
});
const hasPoiType = (poi) => !!poi.is_pickup_location || !!poi.is_area;
/** What the POI editor accepts. Points of interest saved before a type was required have none, so a city takes those too. */
const PoiSchema = PoiBaseSchema.refine(hasPoiType);
const CitySchema = index$1.libExports.z.object({
    /** Negative until the country has been saved. */
    id: index$1.libExports.z.number().default(-1),
    name: index$1.libExports.z.string().trim().nonempty(),
    /** Hours from GMT, or null to follow the country's offset. */
    gmt_offset: index$1.libExports.z.number().nullable(),
    latitude: LatitudeSchema,
    longitude: LongitudeSchema,
    permalink: index$1.libExports.z.string().trim().nonempty(),
    pois: index$1.libExports.z.array(PoiBaseSchema),
});
/** A named group of countries. One marketplace can be linked to any number of countries. */
const MarketplaceSchema = index$1.libExports.z.object({
    /** Negative until a country linked to it has been saved. */
    id: index$1.libExports.z.number().default(-1),
    name: index$1.libExports.z.string().trim().nonempty(),
});
const CountrySchema = index$1.libExports.z.object({
    /** `-1` until the country has been saved. */
    id: index$1.libExports.z.number().default(-1),
    /** Reference name of the country. */
    ref: index$1.libExports.z.string().trim().nonempty(),
    english_name: index$1.libExports.z.string().trim().nonempty(),
    abbreviation: index$1.libExports.z.string().trim().nonempty(),
    /** Hours from GMT. Fractions are valid, e.g. `5.5` for India. */
    gmt_offset: index$1.libExports.z.number(),
    currency: CountryCurrencySchema,
    phone_prefix: index$1.libExports.z.string().trim().nonempty(),
    level_two_naming: LevelTwoNamingSchema.nullable(),
    cities: index$1.libExports.z.array(CitySchema),
    marketplaces: index$1.libExports.z.array(MarketplaceSchema),
});

/** Every endpoint answers 200 and reports its failures in `ExceptionMsg`. */
async function post(endpoint, params = {}) {
    const { data } = await axios.axios.post(endpoint, params);
    if (data.ExceptionMsg) {
        throw new InterceptorError.InterceptorError(data.ExceptionMsg, data.ExceptionCode);
    }
    return data.My_Result;
}
const toCountry = ({ country_ref, ...country }) => ({ ...country, ref: country_ref ?? country.ref });
/** Whether the country and everything in it have been saved, and so have their real ids. */
function hasRealIds({ id, cities, marketplaces }) {
    return [{ id }, ...cities, ...cities.flatMap(city => city.pois), ...marketplaces].every(item => item.id > 0);
}
const isCountry = (answer) => !!(answer?.country_ref ?? answer?.ref) && !!answer.cities && !!answer.marketplaces;
/** The country with the names its marketplaces have in `renamed`. Each country keeps its own copy of the name. */
function withMarketplaceNames(country, renamed) {
    return { ...country, marketplaces: country.marketplaces.map(linked => renamed.find(({ id }) => id === linked.id) ?? linked) };
}
/** Countries setup. Every endpoint but the currencies one is for Super Admins only. */
class CountriesService {
    async getCountries() {
        const countries = await post('/Get_Exposed_Countries_Mgmt');
        return countries.map(toCountry);
    }
    /** Whole hours only, in order. */
    async getGmtOffsets() {
        const offsets = await post('/Get_Exposed_Gmt_Offsets');
        return offsets.map(({ code }) => Number(code));
    }
    getLevelTwoNamings() {
        return post('/Get_Exposed_Level_Two_Namings');
    }
    getCurrencies() {
        return post('/Get_Exposed_Currencies');
    }
    /** Every marketplace, whether or not a country is linked to it. */
    getMarketplaces() {
        return post('/Get_Exposed_Marketplaces');
    }
    /**
     * Creates the country when its id is negative, otherwise updates it. Its cities and marketplaces are saved with it,
     * and a renamed marketplace is renamed everywhere.
     *
     * Resolves to the country as saved, or to null when it had new items and the backend did not return their ids.
     * Read the countries again then: saving those items a second time would create them twice.
     */
    async saveCountry(country) {
        const sent = CountrySchema.parse(country);
        const answer = await post('/Save_Exposed_Country', { country: sent });
        const saved = isCountry(answer) ? toCountry(answer) : sent;
        if (hasRealIds(saved))
            return saved;
        return hasRealIds(sent) ? sent : null;
    }
}

/** How many items a section holds. Nothing while it is empty. Styled by `editor.css`. */
const CountBadge = ({ count }) => count > 0 && (index.h("wa-badge", { class: "editor__count", variant: "neutral", appearance: "filled", pill: true }, count));

/** Id for an item the backend has not seen yet: negative and unique within its list. */
function nextDraftId(items) {
    return Math.min(0, ...items.map(item => item.id)) - 1;
}
/** Replaces the item with the same id, or appends it. */
function upsertById(items, item) {
    return items.some(existing => existing.id === item.id) ? items.map(existing => (existing.id === item.id ? item : existing)) : [...items, item];
}
function removeById(items, id) {
    return items.filter(item => item.id !== id);
}

/** Formats an offset in hours for display: `2` is "GMT+2", `5.5` is "GMT+5:30", `0` is "GMT". */
function formatGmtOffset(offset) {
    if (offset === 0)
        return 'GMT';
    const totalMinutes = Math.round(Math.abs(offset) * 60);
    const minutes = totalMinutes % 60;
    return `GMT${offset < 0 ? '-' : '+'}${Math.floor(totalMinutes / 60)}${minutes ? `:${String(minutes).padStart(2, '0')}` : ''}`;
}
/** Select value for a city that follows its country, stored as a null offset. */
const COUNTRY_DEFAULT_OFFSET = 'default';
/** Options for picking one of `offsets`. */
const getOffsetOptions = (offsets) => offsets.map(offset => ({ value: offset.toString(), label: formatGmtOffset(offset) }));
/** Offsets a city can pick, its country's first. */
function getCityOffsetOptions(countryOffset, offsets) {
    const countryDefault = typeof countryOffset === 'number'
        ? t.t('Lcz_CountryDefaultOffset', { fallback: '%1 (country default)', params: [formatGmtOffset(countryOffset)] })
        : t.t('Lcz_CountryDefault', { fallback: 'Country default' });
    return [{ value: COUNTRY_DEFAULT_OFFSET, label: countryDefault }, ...getOffsetOptions(offsets)];
}

/** Set by `ir-editable-cell` on itself while it holds a value that cannot be committed. */
const REFUSED_EDIT = 'data-refused-edit';
/**
 * Takes the user back to a table cell whose text was refused, in another tab if need be.
 * Returns whether there was one: saving would then drop the text without a word.
 */
function returnToRefusedEdit(container) {
    const cell = container.querySelector(`ir-editable-cell[${REFUSED_EDIT}]`);
    if (!cell)
        return false;
    const panel = cell.closest('wa-tab-panel');
    if (panel)
        panel.closest('wa-tab-group').active = panel.getAttribute('name');
    // The panel only becomes visible, and so focusable, once the tab group has rendered.
    requestAnimationFrame(() => requestAnimationFrame(() => cell.edit()));
    return true;
}

const irCityEditorDrawerCss = () => `wa-select.sc-ir-city-editor-drawer::part(listbox),wa-select.sc-ir-city-editor-drawer [part~="listbox"]{box-sizing:border-box;width:max-content;min-width:100%;max-width:20rem;max-height:min(300px, var(--auto-size-available-height, 300px))}wa-option.sc-ir-city-editor-drawer,wa-option.sc-ir-city-editor-drawer::part(label),wa-option.sc-ir-city-editor-drawer [part~="label"]{white-space:normal}.editor.sc-ir-city-editor-drawer{display:grid;gap:var(--wa-space-2xl)}.editor__card.sc-ir-city-editor-drawer{--spacing:0}.editor__card.sc-ir-city-editor-drawer::part(header),.editor__card.sc-ir-city-editor-drawer [part~="header"]{padding:var(--wa-space-m)}.editor__lists.sc-ir-city-editor-drawer{min-inline-size:0}@media (min-width: 1280px){.editor--split.sc-ir-city-editor-drawer{grid-template-columns:clamp(24rem, 29vw, 30rem) minmax(0, 1fr);gap:var(--wa-space-3xl)}.editor--split.sc-ir-city-editor-drawer .editor__details.sc-ir-city-editor-drawer{position:sticky;inset-block-start:0;align-self:start;padding-block-start:var(--wa-space-m)}}.editor__heading.sc-ir-city-editor-drawer{display:flex;align-items:center;gap:var(--wa-space-xs);margin:0;color:var(--wa-color-text-normal);font-family:inherit;font-size:var(--wa-font-size-m);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed)}.editor__count.sc-ir-city-editor-drawer{font-size:var(--wa-font-size-xs);font-variant-numeric:tabular-nums}.editor__form.sc-ir-city-editor-drawer{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:var(--wa-space-m)}.editor__form.sc-ir-city-editor-drawer>.editor__heading.sc-ir-city-editor-drawer{grid-column:1 / -1}.editor__field--wide.sc-ir-city-editor-drawer{grid-column:span 2}@media (min-width: 1000px) and (max-width: 1279.98px){.editor__form.sc-ir-city-editor-drawer{grid-template-columns:repeat(4, minmax(0, 1fr))}}.editor__footer.sc-ir-city-editor-drawer{display:flex;justify-content:flex-end;gap:var(--wa-space-s);inline-size:100%}.sc-ir-city-editor-drawer-h{display:block}`;

const TEXT_EVENTS$1 = 'text-change input input-change';
const createBlankPoi = (id) => ({ id, name: '', latitude: null, longitude: null, is_pickup_location: false, is_area: false });
const IrCityEditorDrawer = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.cityDone = index.createEvent(this, "cityDone", 7);
        this.cityEditorClose = index.createEvent(this, "cityEditorClose", 7);
    }
    get el() { return index.getElement(this); }
    /** The city to edit. The drawer is open while this is set. */
    city = null;
    isNew = false;
    countryGmtOffset;
    /** The offsets a city can have of its own. */
    gmtOffsets = [];
    draft = null;
    /** The point of interest open in its dialog. */
    editedPoi = null;
    /** The removal waiting for the user's confirmation. */
    removal = null;
    cityDone;
    cityEditorClose;
    formId = `city-form__id-${v4.v4()}`;
    handleCityChange(city) {
        this.draft = city ? structuredClone(city) : null;
    }
    updateDraft(changes) {
        this.draft = { ...this.draft, ...changes };
    }
    askToRemovePoi(poi) {
        this.removal = {
            message: t.t('Lcz_AreYouSureDeleteNamed', { fallback: 'Are you sure you want to delete %1?', params: [poi.name] }),
            confirmLabel: t.t('Lcz_Delete', { fallback: 'Delete' }),
            apply: () => this.updateDraft({ pois: removeById(this.draft.pois, poi.id) }),
        };
    }
    submit() {
        if (returnToRefusedEdit(this.el))
            return;
        const { permalink } = this.draft;
        // Enter submits before the mask has tidied the text. One that was not edited stays as it is: it may be in use.
        const result = CitySchema.safeParse({ ...this.draft, permalink: permalink === this.city.permalink ? permalink : masks.toPermalink(permalink) });
        if (result.success)
            this.cityDone.emit(result.data);
    }
    renderForm() {
        const { name, permalink, gmt_offset, latitude, longitude } = this.draft;
        const offsetValue = gmt_offset?.toString() ?? COUNTRY_DEFAULT_OFFSET;
        return (index.h("form", { id: this.formId, class: "editor__form", onSubmit: e => {
                e.preventDefault();
                this.submit();
            } }, index.h("h3", { class: "editor__heading" }, t.t('Lcz_General', { fallback: 'General' })), index.h("ir-validator", { class: "editor__field--wide", schema: CitySchema.shape.name, value: name, valueEvent: TEXT_EVENTS$1 }, index.h("ir-input", { label: t.t('Lcz_Name', { fallback: 'Name' }), value: name, "onText-change": (e) => this.updateDraft({ name: e.detail }) })), index.h("ir-validator", { class: "editor__field--wide", schema: CitySchema.shape.permalink, value: permalink, valueEvent: TEXT_EVENTS$1 }, index.h("ir-input", { label: t.t('Lcz_Permalink', { fallback: 'Permalink' }), mask: "permalink", value: permalink, "onText-change": (e) => this.updateDraft({ permalink: e.detail }) })), index.h("wa-select", { class: "editor__field--wide", size: "s", label: t.t('Lcz_GmtOffset', { fallback: 'GMT offset' }), value: offsetValue, defaultValue: offsetValue, onchange: e => {
                const value = e.target.value;
                this.updateDraft({ gmt_offset: value === COUNTRY_DEFAULT_OFFSET ? null : Number(value) });
            } }, getCityOffsetOptions(this.countryGmtOffset, this.gmtOffsets).map(option => (index.h("wa-option", { key: option.value, value: option.value }, option.label)))), index.h("ir-coordinate-fields", { latitude: latitude, longitude: longitude, onCoordinatesChange: e => this.updateDraft(e.detail) })));
    }
    render() {
        return (index.h(index.Host, { key: 'fd94a5be78cd866c8637c666aaa7e7fad6dc42b6', "data-testid": "city-editor-drawer" }, index.h("ir-drawer", { key: '60db9befad24b69e52130cf58bf7c94c07797f36', style: { '--ir-drawer-width': '84rem' }, lightDismiss: false, label: this.isNew ? t.t('Lcz_NewCity', { fallback: 'New city' }) : t.t('Lcz_EditFieldAriaLabel', { fallback: 'Edit %1', params: [this.city?.name ?? ''] }), open: !!this.city, onDrawerHide: e => {
                e.stopPropagation();
                this.cityEditorClose.emit();
            } }, this.draft && (index.h("div", { key: 'e25da855477a61d013eb73cf194303e57bc6c1ad', class: "editor editor--split" }, index.h("section", { key: '75619af9a0bdd4635bca0eba3a316ef669879e0c', class: "editor__details", "aria-label": t.t('Lcz_General', { fallback: 'General' }) }, index.h("wa-card", { key: 'f5fd9984fc282ea27c4c0cca52172850010f7984', appearance: "plain", class: "editor__card" }, this.renderForm())), index.h("section", { key: '417a069fec538004b3626878e9eb33861c7c4905', class: "editor__lists", "aria-label": t.t('Lcz_PointsOfInterest', { fallback: 'POI' }) }, index.h("wa-card", { key: '09d3e3ea37ab26e335c436ed57d9f21d5c5addd0', appearance: "plain", class: "editor__card" }, index.h("h3", { key: '44d17eebb78fb4d0e322bbe1f80515641541ecdc', slot: "header", class: "editor__heading" }, t.t('Lcz_PointsOfInterest', { fallback: 'POI' }), index.h(CountBadge, { key: 'd068a387d1c4bf14c7ab4c8ba85be5c66eecde0f', count: this.draft.pois.length })), index.h("ir-city-pois-table", { key: 'b84255155c87aecc72795ad51efe103a17612563', pois: this.draft.pois, onCreatePoi: () => (this.editedPoi = createBlankPoi(nextDraftId(this.draft.pois))), onEditPoi: e => (this.editedPoi = e.detail), onPoiChange: e => this.updateDraft({ pois: upsertById(this.draft.pois, e.detail) }), onRemovePoi: e => this.askToRemovePoi(e.detail) }))))), index.h("div", { key: 'd727a99a5fbc8aa7fdc9083a4af2ff7730da2de1', slot: "footer", class: "editor__footer" }, index.h("ir-custom-button", { key: '327b92ec7a9d0da621325e7c4c949846d624e695', size: "m", "data-drawer": "close", appearance: "filled", variant: "neutral" }, t.t('Lcz_Cancel', { fallback: 'Cancel' })), index.h("ir-custom-button", { key: '9482675443c6955722781253abf078258e42ff11', size: "m", type: "submit", form: this.formId, appearance: "accent", variant: "brand" }, t.t('Lcz_Done', { fallback: 'Done' })))), index.h("ir-poi-editor-dialog", { key: 'e3dc3f23611e361d244ef6df98e2adb522da24d4', poi: this.editedPoi, isNew: !this.draft?.pois.some(poi => poi.id === this.editedPoi?.id), onPoiDone: e => {
                this.updateDraft({ pois: upsertById(this.draft.pois, e.detail) });
                this.editedPoi = null;
            }, onPoiEditorClose: () => (this.editedPoi = null) }), index.h("ir-removal-dialog", { key: '84090ceaa89921ab206b3426cfc2d2d65d356c1d', removal: this.removal, onRemovalDialogClose: e => {
                e.stopPropagation();
                this.removal = null;
            } })));
    }
    static get watchers() { return {
        "city": [{
                "handleCityChange": 0
            }]
    }; }
};
IrCityEditorDrawer.style = irCityEditorDrawerCss();

/** A text field. Takes the props of `ir-input`, such as `inputmode`, `mask` or `maxlength`. */
const inputEditor = (props = {}) => ({
    isText: true,
    render: cell => (index.h("ir-input", { part: "control", exportparts: "base:control-base, input:control-input", ...props, label: cell.label, value: cell.value, "aria-invalid": String(cell.isInvalid), "onText-change": (event) => cell.change(event.detail) })),
    getTarget: (control) => control.getNativeInput(),
    start(input, cell) {
        if (cell.typed) {
            input.value = cell.draft;
            input.dispatchEvent(new InputEvent('input', { bubbles: true, composed: true }));
        }
        input.focus();
        if (cell.typed || cell.caret === 'end')
            input.setSelectionRange(input.value.length, input.value.length);
        else
            input.select();
    },
});
/** A list that opens with the cell, and saves on picking. Typing over the cell goes to the option that starts with it. */
const selectEditor = ({ options }) => ({
    getText: value => options.find(option => option.value === value)?.label ?? '',
    // Enter picks the highlighted option.
    keepsKey: event => event.key === 'Enter',
    render: cell => (index.h("wa-select", { part: "control", exportparts: "combobox:control-base, display-input:control-input, listbox:control-popup", size: "s", label: cell.label, value: cell.value, defaultValue: cell.value, onchange: event => cell.commit(event.target.value), "onwa-after-hide": () => cell.cancel() }, options.map(option => (index.h("wa-option", { part: "option", key: option.value, value: option.value }, option.label))))),
    getTarget: control => control.updateComplete.then(() => control),
    start(control, { typed }) {
        // The select only listens to the keyboard once this event is over.
        const typeIntoList = () => queueMicrotask(() => [...typed].forEach(key => control.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true, composed: true }))));
        if (typed)
            control.addEventListener('wa-show', typeIntoList, { once: true });
        control.focus();
        control.show();
    },
});

const CoordinatesSchema = PoiBaseSchema.pick({ latitude: true, longitude: true });
/** Reads a typed latitude or longitude. Null when it is not a number. */
function parseCoordinate(text) {
    const normalized = number.normalizeNumericInput(text).trim().replace(',', '.');
    const value = Number(normalized);
    return normalized === '' || Number.isNaN(value) ? null : value;
}
/** Google Maps with a pin at the coordinates. Empty while they are not a place. */
function getGoogleMapsUrl(coordinates) {
    const { success, data } = CoordinatesSchema.safeParse(coordinates);
    return success ? `https://www.google.com/maps/search/?${new URLSearchParams({ api: '1', query: `${data.latitude},${data.longitude}` })}` : '';
}
const NUMBER = String.raw `(-?\d{1,3}(?:\.\d+)?)`;
const DECIMAL = String.raw `(-?\d{1,3}\.\d+)`;
/** As Google Maps copies them: "33.8938, 35.5018". Without the space both need decimals, since "33,89" may be a single number. */
const COPIED_PAIR = [new RegExp(`^\\(?${NUMBER},\\s+${NUMBER}\\)?$`), new RegExp(`^\\(?${DECIMAL},${DECIMAL}\\)?$`)];
/** One part of a link, such as "33.8938,35.5018" or "loc:33.8938,35.5018(Beirut)". */
const LINK_PAIR = new RegExp(`^(?:loc:)?\\s*${NUMBER}\\s*,\\s*${NUMBER}\\s*(?:$|\\()`);
/** The pin of a place. A link may go through several: the last one is the place it shows. */
const LINK_PIN = new RegExp(`!3d${NUMBER}!4d${NUMBER}`, 'g');
/** The middle of the map. */
const LINK_VIEW = new RegExp(`/@${NUMBER},${NUMBER},`);
const GOOGLE_HOST = /^(?:www\.|maps\.)?google\.[a-z]{2,3}(?:\.[a-z]{2})?$/;
function matchGoogleMapsUrl(text) {
    try {
        const url = new URL(/^https?:\/\//i.test(text) ? text : `https://${text}`);
        if (!GOOGLE_HOST.test(url.hostname))
            return null;
        const path = decodeURIComponent(url.pathname);
        const matchParam = (name) => LINK_PAIR.exec(url.searchParams.get(name) ?? '');
        // Directions go through several places. Only the destination is one the user can have meant.
        if (path.includes('/dir/'))
            return matchParam('destination');
        return ([...decodeURIComponent(url.href).matchAll(LINK_PIN)].at(-1) ??
            ['query', 'q', 'll', 'center'].map(matchParam).find(Boolean) ??
            path
                .split('/')
                .map(part => LINK_PAIR.exec(part.replace(/\+/g, ' ')))
                .find(Boolean) ??
            LINK_VIEW.exec(path));
    }
    catch {
        return null; // Not a link, or a malformed one.
    }
}
/** Reads both coordinates out of a Google Maps link, or out of the text Google Maps copies. */
function parseCoordinates(text) {
    const normalized = number.normalizeNumericInput(text).trim();
    const match = COPIED_PAIR.map(pattern => pattern.exec(normalized)).find(Boolean) ?? matchGoogleMapsUrl(normalized);
    if (!match)
        return null;
    return CoordinatesSchema.safeParse({ latitude: Number(match[1]), longitude: Number(match[2]) }).data ?? null;
}
const isLink = (text) => /^\s*(?:https?:\/\/|(?:www\.|maps\.)?google\.|(?:maps\.app\.)?goo\.gl\/)/i.test(text);
/** Reads the text of one coordinate's cell: that coordinate, or both when it holds a link. Null when it is neither. */
function parseCoordinateCell(axis, text) {
    const both = parseCoordinates(text);
    if (both)
        return both;
    const value = parseCoordinate(text);
    return CoordinatesSchema.shape[axis].safeParse(value).success ? { [axis]: value } : null;
}

/** Icon button used in the rows of the countries tables. Styled by `searchable-table.css`. */
const RowAction = ({ icon, label, onAction }) => (index.h("ir-custom-button", { class: { 'row-action': true, 'row-action--danger': icon === 'trash-can', 'pressable': true }, appearance: "plain", variant: "neutral", onClickHandler: onAction }, index.h("wa-icon", { name: icon, label: label })));
/** Opens the coordinates of a row in Google Maps, in a new tab. */
const MapAction = ({ place }) => {
    const url = getGoogleMapsUrl(place);
    return (index.h("ir-custom-button", { class: "row-action pressable", appearance: "plain", variant: "neutral", disabled: !url, href: url, target: "_blank", rel: "noopener noreferrer" }, index.h("wa-icon", { name: "map-location-dot", label: t.t('Lcz_ViewNamedOnGoogleMaps', { fallback: 'View %1 on Google Maps', params: [place.name] }) })));
};
/** Labelled button that adds a row to a table. */
const AddAction = ({ label, onAction }) => (index.h("ir-custom-button", { class: "pressable", appearance: "outlined", variant: "neutral", onClickHandler: onAction }, index.h("wa-icon", { name: "plus", slot: "start" }), label));

/** What the arrow keys land on: the editable cells, and the buttons and links of a row. Read-only cells are skipped. */
const STOPS = 'tbody :is(ir-editable-cell, wa-button, button, a[href])';
/** Rows a PageUp or PageDown jumps. */
const PAGE_ROWS = 10;
/** The stop last focused, if any. */
const tabStops = new WeakMap();
const observedTables = new WeakSet();
const pendingTables = new WeakSet();
const getStops = (container) => Array.from(container.querySelectorAll(STOPS));
const getColumn = (stop) => stop.closest('td').cellIndex;
/** The row that many rows away, not counting those without stops. Short of that many, the last one on the way. */
function walkRows(row, distance) {
    let reached = row;
    let next = row;
    let left = Math.abs(distance);
    while (left > 0 && (next = (distance > 0 ? next.nextElementSibling : next.previousElementSibling))) {
        if (!next.querySelector(STOPS))
            continue;
        reached = next;
        left--;
    }
    return reached;
}
/** The stop in the same column as another, or in the closest column that has one. */
function getClosestStop(row, from) {
    const column = getColumn(from);
    const distance = (stop) => Math.abs(getColumn(stop) - column);
    const stops = getStops(row);
    const closest = Math.min(...stops.map(distance));
    const candidates = stops.filter(stop => distance(stop) === closest);
    // A cell may hold several buttons: stay on the same one.
    const position = getStops(from.closest('td')).indexOf(from);
    return candidates[Math.min(position, candidates.length - 1)];
}
/** A key that types a character, rather than being a command. */
const isPrintable = (event) => event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey;
const setTabIndex = (stop, tabindex) => {
    if (stop && stop.getAttribute('tabindex') !== tabindex)
        stop.setAttribute('tabindex', tabindex);
};
/** Rows come and go with the search and the pages: without the stop last focused, Tab goes to the first one. */
function syncTabStops(table) {
    const stops = getStops(table);
    const tabStop = table.contains(tabStops.get(table) ?? null) ? tabStops.get(table) : stops[0];
    stops.forEach(stop => setTabIndex(stop, stop === tabStop ? '0' : '-1'));
}
/** Buttons change the table one by one as they render: going through it once per frame is enough. */
function scheduleSync(table) {
    if (pendingTables.has(table))
        return;
    pendingTables.add(table);
    requestAnimationFrame(() => {
        pendingTables.delete(table);
        syncTabStops(table);
    });
}
/** Makes the table a single tab stop, walked with the arrow keys. Safe to call on every render. */
function observeGrid(table) {
    if (!table || observedTables.has(table))
        return;
    observedTables.add(table);
    // Buttons render after the table does, each in its own time.
    new MutationObserver(() => scheduleSync(table)).observe(table, { childList: true, subtree: true });
    syncTabStops(table);
}
/** Whatever takes the focus, by click or by key, becomes the tab stop. */
function handleGridFocus(event) {
    const stop = event.target.closest(STOPS);
    const table = event.currentTarget;
    const previous = tabStops.get(table);
    if (!stop || stop === previous)
        return;
    tabStops.set(table, stop);
    // Without a previous one, the tab stop is still the first of the table.
    if (!previous)
        return syncTabStops(table);
    setTabIndex(previous, '-1');
    setTabIndex(stop, '0');
}
function focusStop(stop) {
    // focus() may scroll further than needed: "nearest" keeps the table still while the cell is in view.
    stop.focus({ preventScroll: true });
    stop.closest('td').scrollIntoView({ block: 'nearest', inline: 'nearest' });
}
function handleGridKeyDown(event) {
    const stop = event.target.closest(STOPS);
    // Keys typed in an open cell, or in a header, are not for the grid.
    if (!stop || stop.hasAttribute('data-editing'))
        return;
    const row = stop.closest('tr');
    const jumpsToEdge = event.ctrlKey || event.metaKey;
    const go = (next) => {
        event.preventDefault();
        if (next)
            focusStop(next);
    };
    const goBeside = (step) => {
        const stops = getStops(row);
        go(stops[stops.indexOf(stop) + step]);
    };
    const goBelow = (distance) => go(getClosestStop(walkRows(row, distance), stop));
    switch (event.key) {
        // Arrow keys are physical, columns follow the reading direction.
        case 'ArrowRight':
            return goBeside(direction.inlineSign());
        case 'ArrowLeft':
            return goBeside(-direction.inlineSign());
        case 'ArrowDown':
            return goBelow(1);
        case 'ArrowUp':
            return goBelow(-1);
        case 'PageDown':
            return goBelow(PAGE_ROWS);
        case 'PageUp':
            return goBelow(-PAGE_ROWS);
        case 'Home':
            return go(getStops(jumpsToEdge ? walkRows(row, -Infinity) : row)[0]);
        case 'End':
            return go(getStops(jumpsToEdge ? walkRows(row, Infinity) : row).pop());
    }
}
/** Goes from row to row until one has the cell looked for. */
function findCell(cell, step, find) {
    let row = cell.closest('tr');
    while (row && (row = (step > 0 ? row.nextElementSibling : row.previousElementSibling))) {
        const found = find(row);
        if (found)
            return found;
    }
    return undefined;
}
/** The next editable cell down (1) or up (-1) in the same column, if any. */
function getCellBelow(cell, step) {
    const column = cell.closest('td')?.cellIndex;
    return findCell(cell, step, row => row.cells[column]?.querySelector('ir-editable-cell') ?? undefined);
}
/** The next (1) or previous (-1) editable cell in reading order, going on to the neighbouring rows. */
function getCellBeside(cell, step) {
    const getCells = (row) => Array.from(row.querySelectorAll('ir-editable-cell'));
    const row = cell.closest('tr');
    if (!row)
        return undefined;
    const cells = getCells(row);
    return cells[cells.indexOf(cell) + step] ?? findCell(cell, step, next => getCells(next).at(step > 0 ? 0 : -1));
}

/** Id of the buttons column, which stays visible when the table scrolls sideways. */
const ACTIONS_COLUMN = 'actions';
const PAGE_SIZES = [20, 50, 100];
const INITIAL_TABLE_VIEW = { search: '', sorting: [], pagination: { pageIndex: 0, pageSize: PAGE_SIZES[0] } };
/** Column option for cells whose text sorts wrongly, such as "GMT+10" before "GMT+2". */
const sortByNumber = (getNumber) => (a, b) => getNumber(a.original) - getNumber(b.original);
const sortByText = (a, b, columnId) => String(a.getValue(columnId)).localeCompare(String(b.getValue(columnId)), undefined, { sensitivity: 'base' });
const ARIA_SORT = { asc: 'ascending', desc: 'descending' };
const SORT_ICONS = { asc: 'arrow-up', desc: 'arrow-down' };
function renderHeader(header) {
    const label = useTable.flexRender(header.column.columnDef.header, header.getContext());
    if (!header.column.getCanSort()) {
        return (index.h("th", { key: header.id, scope: "col", class: { 'sticky-column': header.column.id === ACTIONS_COLUMN } }, label));
    }
    const direction = header.column.getIsSorted();
    return (index.h("th", { key: header.id, scope: "col", class: "sortable", "aria-sort": direction ? ARIA_SORT[direction] : 'none', onClick: header.column.getToggleSortingHandler() }, index.h("button", { type: "button", class: { 'searchable-table__sort': true, 'searchable-table__sort--idle': !direction } }, index.h("span", null, label), index.h("wa-icon", { name: direction ? SORT_ICONS[direction] : 'arrows-up-down', "aria-hidden": "true" }))));
}
/** Table shared by the countries and cities lists. The host must include `searchable-table.css` and `common/table.css`. */
const SearchableTable = ({ rows, columns, view, onViewChange, searchLabel, recordLabel, emptyMessage, emptyIcon, fill, action, }) => {
    const search = view.search.trim();
    const { pageSize } = view.pagination;
    const changeView = (changes) => onViewChange({ ...view, pagination: { pageSize, pageIndex: 0 }, ...changes });
    const table = useTable.useTable({
        data: rows,
        columns,
        state: { globalFilter: search, sorting: view.sorting, pagination: view.pagination },
        // Sorting is the only state the table changes itself.
        onStateChange: state => changeView({ sorting: state.sorting }),
        getRowId: row => String(row.id),
        globalFilterFn: 'includesString',
        // The default inspects the first row only, and would skip a column that happens to be blank there.
        getColumnCanGlobalFilter: () => true,
        getCoreRowModel: useTable.getCoreRowModel(),
        getFilteredRowModel: useTable.getFilteredRowModel(),
        getSortedRowModel: useTable.getSortedRowModel(),
        getPaginationRowModel: useTable.getPaginationRowModel(),
        autoResetPageIndex: false,
        enableMultiSort: false,
        sortDescFirst: false,
        defaultColumn: { sortingFn: sortByText, sortUndefined: 'last' },
    });
    const total = table.getFilteredRowModel().rows.length;
    // Removing the last row of the last page would otherwise leave an empty page.
    const pageIndex = Math.min(view.pagination.pageIndex, Math.max(table.getPageCount() - 1, 0));
    if (pageIndex !== view.pagination.pageIndex) {
        table.setOptions(options => ({ ...options, state: { ...options.state, pagination: { pageSize, pageIndex } } }));
    }
    const visibleRows = table.getRowModel().rows;
    const handlePagination = (event, pagination) => {
        event.stopImmediatePropagation();
        event.stopPropagation();
        event.currentTarget.parentElement.querySelector('.table--container').scrollTop = 0;
        changeView({ pagination });
    };
    return (index.h("div", { class: { 'searchable-table--fill': fill } }, rows.length > 0 && (index.h("div", { class: "searchable-table__toolbar" }, index.h("ir-input", { class: "searchable-table__search", withClear: true, label: searchLabel, placeholder: searchLabel, value: view.search, "onText-change": (e) => changeView({ search: e.detail }) }, index.h("wa-icon", { slot: "start", name: "magnifying-glass" })), action)), index.h("div", { class: "table--container" }, index.h("table", { class: "table data-table", role: rows.length > 0 ? 'grid' : undefined, ref: observeGrid, onFocusin: handleGridFocus, onKeyDown: handleGridKeyDown }, rows.length > 0 && (index.h("thead", null, table.getHeaderGroups().map(headerGroup => (index.h("tr", { key: headerGroup.id }, headerGroup.headers.map(renderHeader)))))), index.h("tbody", null, visibleRows.map(row => (index.h("tr", { class: "ir-table-row", key: row.id }, row.getVisibleCells().map(cell => (index.h("td", { key: cell.id, class: { 'sticky-column': cell.column.id === ACTIONS_COLUMN } }, useTable.flexRender(cell.column.columnDef.cell, cell.getContext()))))))), visibleRows.length === 0 && (index.h("tr", { class: "empty-row" }, index.h("td", { colSpan: columns.length }, index.h("ir-empty-state", { message: search ? t.t('Lcz_NoResultsForContext', { fallback: 'No results for %1', params: [search] }) : emptyMessage }, index.h("wa-icon", { slot: "icon", class: "searchable-table__empty-icon", name: search ? 'magnifying-glass' : emptyIcon }), !search && action))))))), total > 0 && (fill || rows.length > PAGE_SIZES[0]) && (index.h("ir-pagination", { class: "data-table--pagination", total: total, pages: table.getPageCount(), pageSize: pageSize, currentPage: pageIndex + 1, allowPageSizeChange: true, pageSizes: PAGE_SIZES, showing: { from: pageIndex * pageSize + 1, to: pageIndex * pageSize + visibleRows.length }, recordLabel: recordLabel, onPageChange: (e) => handlePagination(e, { pageSize, pageIndex: e.detail.currentPage - 1 }), onPageSizeChange: (e) => handlePagination(e, { pageSize: e.detail.pageSize, pageIndex: 0 }) }))));
};

const irCityPoisTableCss = () => `.sc-ir-city-pois-table-h{display:block}.poi__types.sc-ir-city-pois-table{display:flex;gap:var(--wa-space-2xs)}.poi__type-cell.sc-ir-city-pois-table{min-width:10rem}`;

const searchableTableCss$3 = () => `.pressable.sc-ir-city-pois-table{transition:transform 160ms cubic-bezier(0.23, 1, 0.32, 1)}.pressable.sc-ir-city-pois-table:active{transform:scale(0.97)}@media (prefers-reduced-motion: reduce){.pressable.sc-ir-city-pois-table:active{transform:none}}.searchable-table__toolbar.sc-ir-city-pois-table{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:var(--wa-space-s);padding:var(--wa-space-m)}.searchable-table__search.sc-ir-city-pois-table{flex:1 1 12rem;min-width:0;max-width:350px}.searchable-table__search.sc-ir-city-pois-table::part(label),.searchable-table__search.sc-ir-city-pois-table [part~="label"]{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0}.searchable-table__sort.sc-ir-city-pois-table{border-radius:var(--wa-border-radius-s);display:flex;align-items:center;gap:0.5rem;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.searchable-table__sort.sc-ir-city-pois-table wa-icon.sc-ir-city-pois-table{font-size:0.75rem}.searchable-table__sort--idle.sc-ir-city-pois-table wa-icon.sc-ir-city-pois-table{opacity:0;transition:opacity 150ms ease}.sortable.sc-ir-city-pois-table:hover .searchable-table__sort--idle.sc-ir-city-pois-table wa-icon.sc-ir-city-pois-table,.searchable-table__sort--idle.sc-ir-city-pois-table:focus-visible wa-icon.sc-ir-city-pois-table{opacity:0.6}@media (hover: none){.searchable-table__sort--idle.sc-ir-city-pois-table wa-icon.sc-ir-city-pois-table{opacity:0.6}}.searchable-table__sort.sc-ir-city-pois-table:focus-visible{outline:var(--wa-focus-ring);outline-offset:var(--wa-focus-ring-offset)}.data-table.sc-ir-city-pois-table{margin-bottom:0;font-variant-numeric:tabular-nums}.table.data-table.sc-ir-city-pois-table thead.sc-ir-city-pois-table th.sc-ir-city-pois-table{color:var(--wa-color-text-quiet)}.table.data-table.sc-ir-city-pois-table .ir-table-row.sc-ir-city-pois-table td.sc-ir-city-pois-table{color:var(--wa-color-text-quiet)}.table.data-table.sc-ir-city-pois-table .ir-table-row.sc-ir-city-pois-table td.sc-ir-city-pois-table:first-child{color:var(--wa-color-text-normal);font-weight:var(--wa-font-weight-bold)}.searchable-table__empty-icon.sc-ir-city-pois-table{color:var(--wa-color-text-quiet)}.row-actions.sc-ir-city-pois-table{display:flex;justify-content:flex-end}.row-action.sc-ir-city-pois-table wa-icon.sc-ir-city-pois-table{color:var(--wa-color-text-quiet);font-size:1.2rem;transition:color 150ms ease}.row-action.sc-ir-city-pois-table:hover wa-icon.sc-ir-city-pois-table,.row-action.sc-ir-city-pois-table:focus-within wa-icon.sc-ir-city-pois-table{color:var(--wa-color-text-normal)}.row-action--danger.sc-ir-city-pois-table wa-icon.sc-ir-city-pois-table,.row-action--danger.sc-ir-city-pois-table:hover wa-icon.sc-ir-city-pois-table,.row-action--danger.sc-ir-city-pois-table:focus-within wa-icon.sc-ir-city-pois-table{color:var(--wa-color-danger-fill-loud)}.searchable-table--fill.sc-ir-city-pois-table{display:flex;flex-direction:column;height:100%}.searchable-table--fill.sc-ir-city-pois-table .table--container.sc-ir-city-pois-table{flex:1 1 0%;min-height:0;overflow-y:auto;scroll-padding-block-start:3rem}.searchable-table--fill.sc-ir-city-pois-table .data-table.sc-ir-city-pois-table{height:auto}.searchable-table--fill.sc-ir-city-pois-table .table.data-table.sc-ir-city-pois-table thead.sc-ir-city-pois-table th.sc-ir-city-pois-table{position:sticky;inset-block-start:0;z-index:3;border-bottom:0 !important;box-shadow:inset 0 -1px 0 var(--wa-color-neutral-border-normal)}`;

const tableCss$3 = () => `.sc-ir-city-pois-table-h{--ir-cell-padding:0.5rem 1rem}.table--container.sc-ir-city-pois-table{overflow-x:auto}.table--container.sc-ir-city-pois-table,.data-table.sc-ir-city-pois-table{height:100%}.ir-table-row.sc-ir-city-pois-table td.sc-ir-city-pois-table{padding:var(--ir-cell-padding) !important;text-align:start;z-index:2;background-color:var(--wa-color-surface-default);white-space:nowrap;color:var(--wa-color-text-normal);box-sizing:border-box;transition-duration:var(--wa-transition-fast)}.table.sc-ir-city-pois-table td.sc-ir-city-pois-table{border-top:0;border-bottom:1px solid var(--wa-color-neutral-border-quiet, #abaeb9);transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.table.sc-ir-city-pois-table tbody.sc-ir-city-pois-table tr.sc-ir-city-pois-table:last-child>td.sc-ir-city-pois-table{border-bottom:0 !important}.cell--align-start.sc-ir-city-pois-table{text-align:start !important}.cell--align-center.sc-ir-city-pois-table{text-align:center !important}.cell--align-end.sc-ir-city-pois-table{text-align:end !important}.table.sc-ir-city-pois-table thead.sc-ir-city-pois-table th.sc-ir-city-pois-table{border:none !important;background:color-mix(in oklab, var(--wa-color-neutral-fill-quiet, #f1f2f3) 60%, transparent);color:var(--wa-color-neutral-on-quiet);padding:0.5rem 1rem !important;text-align:start}.data-table.sc-ir-city-pois-table thead.sc-ir-city-pois-table th.sc-ir-city-pois-table{box-sizing:border-box;background:var(--wa-color-surface-default) !important;padding-top:0.5rem !important;padding-bottom:0.5rem !important;border-bottom:var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-neutral-border-normal) !important;color:var(--wa-color-text-normal)}.empty-row.sc-ir-city-pois-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.sortable.sc-ir-city-pois-table,.ir-table-row.sc-ir-city-pois-table{transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.sortable.sc-ir-city-pois-table{text-transform:capitalize;cursor:pointer}.table.sc-ir-city-pois-table thead.sc-ir-city-pois-table th.sortable.sc-ir-city-pois-table{transition-property:background, border, box-shadow, color;transition-duration:var(--wa-transition-fast);transition-timing-function:var(--wa-transition-easing)}.table.sc-ir-city-pois-table thead.sc-ir-city-pois-table th.sortable.sc-ir-city-pois-table:hover{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.table.sc-ir-city-pois-table thead.sc-ir-city-pois-table th.sortable.sc-ir-city-pois-table:active{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.sortable.sc-ir-city-pois-table:active{color:#212529;background-color:#e2e8f0;border-color:#d3d9df}.sortable.sc-ir-city-pois-table svg.sc-ir-city-pois-table{color:var(--wa-color-brand-fill-loud)}.ir-table-row.sc-ir-city-pois-table:hover td.sc-ir-city-pois-table{background:var(--wa-color-neutral-fill-quiet, #f1f2f3) !important}.--clickable.ir-table-row.sc-ir-city-pois-table:hover td.sc-ir-city-pois-table{background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.--clickable.ir-table-row.sc-ir-city-pois-table:active td.sc-ir-city-pois-table{background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.selected.sc-ir-city-pois-table td.sc-ir-city-pois-table{background:var(--wa-color-brand-fill-quiet) !important;border-color:var(--wa-color-neutral-border-quiet) !important;color:var(--gray-dark) !important;transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.selected.ir-table-row.sc-ir-city-pois-table:hover td.sc-ir-city-pois-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-hover)) !important}.selected.ir-table-row.sc-ir-city-pois-table:active td.sc-ir-city-pois-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-active)) !important}.data-table.sc-ir-city-pois-table .empty-row.sc-ir-city-pois-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.data-table--pagination.sc-ir-city-pois-table{padding:0.5rem 1rem;background:var(--wa-color-surface-default);border-top:1px solid var(--wa-color-neutral-90)}.sticky-column.sc-ir-city-pois-table{position:sticky !important;inset-inline-end:0;background-color:var(--wa-color-surface-default, white)}`;

/** Every way to type a point of interest. Having none is not one of them. */
const TYPE_CHOICES = {
    pickup: { is_pickup_location: true, is_area: false },
    area: { is_pickup_location: false, is_area: true },
    both: { is_pickup_location: true, is_area: true },
};
const IrCityPoisTable = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.createPoi = index.createEvent(this, "createPoi", 7);
        this.editPoi = index.createEvent(this, "editPoi", 7);
        this.removePoi = index.createEvent(this, "removePoi", 7);
        this.poiChange = index.createEvent(this, "poiChange", 7);
    }
    pois = [];
    view = INITIAL_TABLE_VIEW;
    createPoi;
    editPoi;
    removePoi;
    /** A point of interest edited in the table itself, with the change applied. */
    poiChange;
    columnHelper = useTable.createColumnHelper();
    getTypes(poi) {
        return [poi.is_pickup_location && t.t('Lcz_PickupLocation', { fallback: 'Pick-up location' }), poi.is_area && t.t('Lcz_Area', { fallback: 'Area' })].filter(Boolean);
    }
    getTypeChoice(poi) {
        return Object.keys(TYPE_CHOICES).find(key => TYPE_CHOICES[key].is_pickup_location === poi.is_pickup_location && TYPE_CHOICES[key].is_area === poi.is_area);
    }
    coordinateColumn(field, label) {
        return this.columnHelper.accessor(field, {
            header: label,
            sortingFn: sortByNumber(poi => poi[field]),
            cell: info => (index.h("ir-editable-cell", { label: label, value: String(info.getValue()), editor: inputEditor({ inputmode: 'decimal' }), validate: text => parseCoordinateCell(field, text) !== null, onCellCommit: e => this.poiChange.emit({ ...info.row.original, ...parseCoordinateCell(field, e.detail) }) }, info.getValue())),
        });
    }
    /** Built on render so the headers follow a language switch. */
    get columns() {
        const typeOptions = Object.entries(TYPE_CHOICES).map(([value, types]) => ({ value, label: this.getTypes(types).join(', ') }));
        return [
            this.columnHelper.accessor('name', {
                header: t.t('Lcz_Name', { fallback: 'Name' }),
                cell: info => (index.h("ir-editable-cell", { label: t.t('Lcz_Name', { fallback: 'Name' }), value: info.getValue(), validate: text => PoiBaseSchema.shape.name.safeParse(text).success, onCellCommit: e => this.poiChange.emit({ ...info.row.original, name: e.detail }) }, info.getValue())),
            }),
            this.coordinateColumn('latitude', t.t('Lcz_Latitude', { fallback: 'Latitude' })),
            this.coordinateColumn('longitude', t.t('Lcz_Longitude', { fallback: 'Longitude' })),
            this.columnHelper.accessor(poi => this.getTypes(poi).join(', '), {
                id: 'type',
                header: t.t('Lcz_Type', { fallback: 'Type' }),
                cell: info => (index.h("ir-editable-cell", { class: "poi__type-cell", label: t.t('Lcz_Type', { fallback: 'Type' }), value: this.getTypeChoice(info.row.original), editor: selectEditor({ options: typeOptions }), onCellCommit: e => this.poiChange.emit({ ...info.row.original, ...TYPE_CHOICES[e.detail] }) }, index.h("span", { class: "poi__types" }, this.getTypes(info.row.original).map(type => (index.h("wa-tag", { key: type, size: "s", variant: "neutral", appearance: "outlined" }, type)))))),
            }),
            this.columnHelper.display({
                id: ACTIONS_COLUMN,
                header: '',
                cell: info => {
                    const poi = info.row.original;
                    return (index.h("div", { class: "row-actions" }, index.h(MapAction, { place: poi }), index.h(RowAction, { icon: "edit", label: t.t('Lcz_EditFieldAriaLabel', { fallback: 'Edit %1', params: [poi.name] }), onAction: () => this.editPoi.emit(poi) }), index.h(RowAction, { icon: "trash-can", label: t.t('Lcz_RemoveFile', { fallback: 'Remove %1', params: [poi.name] }), onAction: () => this.removePoi.emit(poi) })));
                },
            }),
        ];
    }
    render() {
        return (index.h(index.Host, { key: '6769583d9e888fa3988c762342c8b5da5975cfeb' }, index.h(SearchableTable, { key: '63bf9c21550b5ce275590f651d640a59d7263825', rows: this.pois, columns: this.columns, view: this.view, onViewChange: view => (this.view = view), searchLabel: t.t('Lcz_SearchPointsOfInterest', { fallback: 'Search POIs' }), recordLabel: t.t('Lcz_PointsOfInterestRecordLabel', { fallback: 'POIs' }), emptyIcon: "location-dot", emptyMessage: t.t('Lcz_NoPointsOfInterestYet', { fallback: 'No POIs yet' }), action: index.h(AddAction, { label: t.t('Lcz_NewPointOfInterest', { fallback: 'New POI' }), onAction: () => this.createPoi.emit() }) })));
    }
};
IrCityPoisTable.style = irCityPoisTableCss() + (searchableTableCss$3() + tableCss$3());

const onlineResources = [
    // {
    //   isJS: true,
    //   link: "https://x.igloorooms.com/manage/micro/app-assets/required/assets/scripts/jquery.min.js",
    // },
    {
        isCSS: true,
        link: 'https://fonts.googleapis.com/css?family=Open+Sans:300,300i,400,400i,600,600i,700,700i%7CQuicksand:300,400,500,700',
    },
    {
        isCSS: true,
        link: 'https://x.igloorooms.com/app-assets/css/bootstrap.css',
    },
    {
        isCSS: true,
        link: 'https://x.igloorooms.com/app-assets/css/bootstrap-extended.css',
    },
    { isCSS: true, link: 'https://x.igloorooms.com/app-assets/css/colors.css' },
    {
        isCSS: true,
        link: 'https://x.igloorooms.com/app-assets/css/core/menu/menu-types/horizontal-menu.css',
    },
    {
        isCSS: true,
        link: 'https://x.igloorooms.com/app-assets/css/core/colors/palette-gradient.css',
    },
    {
        isCSS: true,
        link: 'https://x.igloorooms.com/app-assets/css/components.css',
    },
    { isCSS: true, link: 'https://x.igloorooms.com/assets/css/style.css' },
    {
        isCSS: true,
        link: 'https://x.igloorooms.com/app-assets/vendors/css/forms/icheck/icheck.css',
    },
    {
        isCSS: true,
        link: 'https://x.igloorooms.com/app-assets/vendors/css/forms/icheck/custom.css',
    },
    {
        isCSS: true,
        link: 'https://x.igloorooms.com/app-assets/css/pages/login-register.css',
    },
    // {
    //   isCSS: true,
    //   link: 'https://x.igloorooms.com/manage/micro/app-assets/required/assets/scripts/daterangepicker/daterangepicker.css',
    // },
    // {
    //   isJS: true,
    //   link: "https://x.igloorooms.com/manage/micro/app-assets/required/assets/scripts/daterangepicker/moment.min.js",
    // },
    // {
    //   isJS: true,
    //   link: "https://x.igloorooms.com/manage/micro/app-assets/required/assets/scripts/daterangepicker/daterangepicker.js",
    // },
];

const appCss = () => `@layer wa-native,wa-base,wa-utilities,wa-color-palette,wa-color-variant,wa-theme,wa-theme-dimension,wa-theme-overrides; @layer wa-base{wa-page :is(*,*:after,*:before){scroll-margin-top:var(--scroll-margin-top)}wa-page[view='desktop'] [data-toggle-nav]{display:none}wa-page[view='mobile'] .wa-desktop-only,wa-page[view='desktop'] .wa-mobile-only{display:none !important}}@layer wa-native,wa-base,wa-utilities,wa-color-palette,wa-color-variant,wa-theme,wa-theme-dimension,wa-theme-overrides; @layer wa-base{wa-page :is(*,*:after,*:before){scroll-margin-top:var(--scroll-margin-top)}wa-page[view='desktop'] [data-toggle-nav]{display:none}wa-page[view='mobile'] .wa-desktop-only,wa-page[view='desktop'] .wa-mobile-only{display:none !important}}@layer wa-color-variant{:where(:root),.wa-brand-blue{--wa-color-brand-95:var(--wa-color-blue-95);--wa-color-brand-90:var(--wa-color-blue-90);--wa-color-brand-80:var(--wa-color-blue-80);--wa-color-brand-70:var(--wa-color-blue-70);--wa-color-brand-60:var(--wa-color-blue-60);--wa-color-brand-50:var(--wa-color-blue-50);--wa-color-brand-40:var(--wa-color-blue-40);--wa-color-brand-30:var(--wa-color-blue-30);--wa-color-brand-20:var(--wa-color-blue-20);--wa-color-brand-10:var(--wa-color-blue-10);--wa-color-brand-05:var(--wa-color-blue-05);--wa-color-brand:var(--wa-color-blue);--wa-color-brand-on:var(--wa-color-blue-on)}.wa-brand-red{--wa-color-brand-95:var(--wa-color-red-95);--wa-color-brand-90:var(--wa-color-red-90);--wa-color-brand-80:var(--wa-color-red-80);--wa-color-brand-70:var(--wa-color-red-70);--wa-color-brand-60:var(--wa-color-red-60);--wa-color-brand-50:var(--wa-color-red-50);--wa-color-brand-40:var(--wa-color-red-40);--wa-color-brand-30:var(--wa-color-red-30);--wa-color-brand-20:var(--wa-color-red-20);--wa-color-brand-10:var(--wa-color-red-10);--wa-color-brand-05:var(--wa-color-red-05);--wa-color-brand:var(--wa-color-red);--wa-color-brand-on:var(--wa-color-red-on)}.wa-brand-orange{--wa-color-brand-95:var(--wa-color-orange-95);--wa-color-brand-90:var(--wa-color-orange-90);--wa-color-brand-80:var(--wa-color-orange-80);--wa-color-brand-70:var(--wa-color-orange-70);--wa-color-brand-60:var(--wa-color-orange-60);--wa-color-brand-50:var(--wa-color-orange-50);--wa-color-brand-40:var(--wa-color-orange-40);--wa-color-brand-30:var(--wa-color-orange-30);--wa-color-brand-20:var(--wa-color-orange-20);--wa-color-brand-10:var(--wa-color-orange-10);--wa-color-brand-05:var(--wa-color-orange-05);--wa-color-brand:var(--wa-color-orange);--wa-color-brand-on:var(--wa-color-orange-on)}.wa-brand-yellow{--wa-color-brand-95:var(--wa-color-yellow-95);--wa-color-brand-90:var(--wa-color-yellow-90);--wa-color-brand-80:var(--wa-color-yellow-80);--wa-color-brand-70:var(--wa-color-yellow-70);--wa-color-brand-60:var(--wa-color-yellow-60);--wa-color-brand-50:var(--wa-color-yellow-50);--wa-color-brand-40:var(--wa-color-yellow-40);--wa-color-brand-30:var(--wa-color-yellow-30);--wa-color-brand-20:var(--wa-color-yellow-20);--wa-color-brand-10:var(--wa-color-yellow-10);--wa-color-brand-05:var(--wa-color-yellow-05);--wa-color-brand:var(--wa-color-yellow);--wa-color-brand-on:var(--wa-color-yellow-on)}.wa-brand-green{--wa-color-brand-95:var(--wa-color-green-95);--wa-color-brand-90:var(--wa-color-green-90);--wa-color-brand-80:var(--wa-color-green-80);--wa-color-brand-70:var(--wa-color-green-70);--wa-color-brand-60:var(--wa-color-green-60);--wa-color-brand-50:var(--wa-color-green-50);--wa-color-brand-40:var(--wa-color-green-40);--wa-color-brand-30:var(--wa-color-green-30);--wa-color-brand-20:var(--wa-color-green-20);--wa-color-brand-10:var(--wa-color-green-10);--wa-color-brand-05:var(--wa-color-green-05);--wa-color-brand:var(--wa-color-green);--wa-color-brand-on:var(--wa-color-green-on)}.wa-brand-cyan{--wa-color-brand-95:var(--wa-color-cyan-95);--wa-color-brand-90:var(--wa-color-cyan-90);--wa-color-brand-80:var(--wa-color-cyan-80);--wa-color-brand-70:var(--wa-color-cyan-70);--wa-color-brand-60:var(--wa-color-cyan-60);--wa-color-brand-50:var(--wa-color-cyan-50);--wa-color-brand-40:var(--wa-color-cyan-40);--wa-color-brand-30:var(--wa-color-cyan-30);--wa-color-brand-20:var(--wa-color-cyan-20);--wa-color-brand-10:var(--wa-color-cyan-10);--wa-color-brand-05:var(--wa-color-cyan-05);--wa-color-brand:var(--wa-color-cyan);--wa-color-brand-on:var(--wa-color-cyan-on)}.wa-brand-indigo{--wa-color-brand-95:var(--wa-color-indigo-95);--wa-color-brand-90:var(--wa-color-indigo-90);--wa-color-brand-80:var(--wa-color-indigo-80);--wa-color-brand-70:var(--wa-color-indigo-70);--wa-color-brand-60:var(--wa-color-indigo-60);--wa-color-brand-50:var(--wa-color-indigo-50);--wa-color-brand-40:var(--wa-color-indigo-40);--wa-color-brand-30:var(--wa-color-indigo-30);--wa-color-brand-20:var(--wa-color-indigo-20);--wa-color-brand-10:var(--wa-color-indigo-10);--wa-color-brand-05:var(--wa-color-indigo-05);--wa-color-brand:var(--wa-color-indigo);--wa-color-brand-on:var(--wa-color-indigo-on)}.wa-brand-purple{--wa-color-brand-95:var(--wa-color-purple-95);--wa-color-brand-90:var(--wa-color-purple-90);--wa-color-brand-80:var(--wa-color-purple-80);--wa-color-brand-70:var(--wa-color-purple-70);--wa-color-brand-60:var(--wa-color-purple-60);--wa-color-brand-50:var(--wa-color-purple-50);--wa-color-brand-40:var(--wa-color-purple-40);--wa-color-brand-30:var(--wa-color-purple-30);--wa-color-brand-20:var(--wa-color-purple-20);--wa-color-brand-10:var(--wa-color-purple-10);--wa-color-brand-05:var(--wa-color-purple-05);--wa-color-brand:var(--wa-color-purple);--wa-color-brand-on:var(--wa-color-purple-on)}.wa-brand-pink{--wa-color-brand-95:var(--wa-color-pink-95);--wa-color-brand-90:var(--wa-color-pink-90);--wa-color-brand-80:var(--wa-color-pink-80);--wa-color-brand-70:var(--wa-color-pink-70);--wa-color-brand-60:var(--wa-color-pink-60);--wa-color-brand-50:var(--wa-color-pink-50);--wa-color-brand-40:var(--wa-color-pink-40);--wa-color-brand-30:var(--wa-color-pink-30);--wa-color-brand-20:var(--wa-color-pink-20);--wa-color-brand-10:var(--wa-color-pink-10);--wa-color-brand-05:var(--wa-color-pink-05);--wa-color-brand:var(--wa-color-pink);--wa-color-brand-on:var(--wa-color-pink-on)}.wa-brand-gray{--wa-color-brand-95:var(--wa-color-gray-95);--wa-color-brand-90:var(--wa-color-gray-90);--wa-color-brand-80:var(--wa-color-gray-80);--wa-color-brand-70:var(--wa-color-gray-70);--wa-color-brand-60:var(--wa-color-gray-60);--wa-color-brand-50:var(--wa-color-gray-50);--wa-color-brand-40:var(--wa-color-gray-40);--wa-color-brand-30:var(--wa-color-gray-30);--wa-color-brand-20:var(--wa-color-gray-20);--wa-color-brand-10:var(--wa-color-gray-10);--wa-color-brand-05:var(--wa-color-gray-05);--wa-color-brand:var(--wa-color-gray);--wa-color-brand-on:var(--wa-color-gray-on)}}@layer wa-color-variant{:where(:root),.wa-neutral-gray{--wa-color-neutral-95:var(--wa-color-gray-95);--wa-color-neutral-90:var(--wa-color-gray-90);--wa-color-neutral-80:var(--wa-color-gray-80);--wa-color-neutral-70:var(--wa-color-gray-70);--wa-color-neutral-60:var(--wa-color-gray-60);--wa-color-neutral-50:var(--wa-color-gray-50);--wa-color-neutral-40:var(--wa-color-gray-40);--wa-color-neutral-30:var(--wa-color-gray-30);--wa-color-neutral-20:var(--wa-color-gray-20);--wa-color-neutral-10:var(--wa-color-gray-10);--wa-color-neutral-05:var(--wa-color-gray-05);--wa-color-neutral:var(--wa-color-gray);--wa-color-neutral-on:var(--wa-color-gray-on)}.wa-neutral-red{--wa-color-neutral-95:var(--wa-color-red-95);--wa-color-neutral-90:var(--wa-color-red-90);--wa-color-neutral-80:var(--wa-color-red-80);--wa-color-neutral-70:var(--wa-color-red-70);--wa-color-neutral-60:var(--wa-color-red-60);--wa-color-neutral-50:var(--wa-color-red-50);--wa-color-neutral-40:var(--wa-color-red-40);--wa-color-neutral-30:var(--wa-color-red-30);--wa-color-neutral-20:var(--wa-color-red-20);--wa-color-neutral-10:var(--wa-color-red-10);--wa-color-neutral-05:var(--wa-color-red-05);--wa-color-neutral:var(--wa-color-red);--wa-color-neutral-on:var(--wa-color-red-on)}.wa-neutral-orange{--wa-color-neutral-95:var(--wa-color-orange-95);--wa-color-neutral-90:var(--wa-color-orange-90);--wa-color-neutral-80:var(--wa-color-orange-80);--wa-color-neutral-70:var(--wa-color-orange-70);--wa-color-neutral-60:var(--wa-color-orange-60);--wa-color-neutral-50:var(--wa-color-orange-50);--wa-color-neutral-40:var(--wa-color-orange-40);--wa-color-neutral-30:var(--wa-color-orange-30);--wa-color-neutral-20:var(--wa-color-orange-20);--wa-color-neutral-10:var(--wa-color-orange-10);--wa-color-neutral-05:var(--wa-color-orange-05);--wa-color-neutral:var(--wa-color-orange);--wa-color-neutral-on:var(--wa-color-orange-on)}.wa-neutral-yellow{--wa-color-neutral-95:var(--wa-color-yellow-95);--wa-color-neutral-90:var(--wa-color-yellow-90);--wa-color-neutral-80:var(--wa-color-yellow-80);--wa-color-neutral-70:var(--wa-color-yellow-70);--wa-color-neutral-60:var(--wa-color-yellow-60);--wa-color-neutral-50:var(--wa-color-yellow-50);--wa-color-neutral-40:var(--wa-color-yellow-40);--wa-color-neutral-30:var(--wa-color-yellow-30);--wa-color-neutral-20:var(--wa-color-yellow-20);--wa-color-neutral-10:var(--wa-color-yellow-10);--wa-color-neutral-05:var(--wa-color-yellow-05);--wa-color-neutral:var(--wa-color-yellow);--wa-color-neutral-on:var(--wa-color-yellow-on)}.wa-neutral-green{--wa-color-neutral-95:var(--wa-color-green-95);--wa-color-neutral-90:var(--wa-color-green-90);--wa-color-neutral-80:var(--wa-color-green-80);--wa-color-neutral-70:var(--wa-color-green-70);--wa-color-neutral-60:var(--wa-color-green-60);--wa-color-neutral-50:var(--wa-color-green-50);--wa-color-neutral-40:var(--wa-color-green-40);--wa-color-neutral-30:var(--wa-color-green-30);--wa-color-neutral-20:var(--wa-color-green-20);--wa-color-neutral-10:var(--wa-color-green-10);--wa-color-neutral-05:var(--wa-color-green-05);--wa-color-neutral:var(--wa-color-green);--wa-color-neutral-on:var(--wa-color-green-on)}.wa-neutral-cyan{--wa-color-neutral-95:var(--wa-color-cyan-95);--wa-color-neutral-90:var(--wa-color-cyan-90);--wa-color-neutral-80:var(--wa-color-cyan-80);--wa-color-neutral-70:var(--wa-color-cyan-70);--wa-color-neutral-60:var(--wa-color-cyan-60);--wa-color-neutral-50:var(--wa-color-cyan-50);--wa-color-neutral-40:var(--wa-color-cyan-40);--wa-color-neutral-30:var(--wa-color-cyan-30);--wa-color-neutral-20:var(--wa-color-cyan-20);--wa-color-neutral-10:var(--wa-color-cyan-10);--wa-color-neutral-05:var(--wa-color-cyan-05);--wa-color-neutral:var(--wa-color-cyan);--wa-color-neutral-on:var(--wa-color-cyan-on)}.wa-neutral-blue{--wa-color-neutral-95:var(--wa-color-blue-95);--wa-color-neutral-90:var(--wa-color-blue-90);--wa-color-neutral-80:var(--wa-color-blue-80);--wa-color-neutral-70:var(--wa-color-blue-70);--wa-color-neutral-60:var(--wa-color-blue-60);--wa-color-neutral-50:var(--wa-color-blue-50);--wa-color-neutral-40:var(--wa-color-blue-40);--wa-color-neutral-30:var(--wa-color-blue-30);--wa-color-neutral-20:var(--wa-color-blue-20);--wa-color-neutral-10:var(--wa-color-blue-10);--wa-color-neutral-05:var(--wa-color-blue-05);--wa-color-neutral:var(--wa-color-blue);--wa-color-neutral-on:var(--wa-color-blue-on)}.wa-neutral-indigo{--wa-color-neutral-95:var(--wa-color-indigo-95);--wa-color-neutral-90:var(--wa-color-indigo-90);--wa-color-neutral-80:var(--wa-color-indigo-80);--wa-color-neutral-70:var(--wa-color-indigo-70);--wa-color-neutral-60:var(--wa-color-indigo-60);--wa-color-neutral-50:var(--wa-color-indigo-50);--wa-color-neutral-40:var(--wa-color-indigo-40);--wa-color-neutral-30:var(--wa-color-indigo-30);--wa-color-neutral-20:var(--wa-color-indigo-20);--wa-color-neutral-10:var(--wa-color-indigo-10);--wa-color-neutral-05:var(--wa-color-indigo-05);--wa-color-neutral:var(--wa-color-indigo);--wa-color-neutral-on:var(--wa-color-indigo-on)}.wa-neutral-purple{--wa-color-neutral-95:var(--wa-color-purple-95);--wa-color-neutral-90:var(--wa-color-purple-90);--wa-color-neutral-80:var(--wa-color-purple-80);--wa-color-neutral-70:var(--wa-color-purple-70);--wa-color-neutral-60:var(--wa-color-purple-60);--wa-color-neutral-50:var(--wa-color-purple-50);--wa-color-neutral-40:var(--wa-color-purple-40);--wa-color-neutral-30:var(--wa-color-purple-30);--wa-color-neutral-20:var(--wa-color-purple-20);--wa-color-neutral-10:var(--wa-color-purple-10);--wa-color-neutral-05:var(--wa-color-purple-05);--wa-color-neutral:var(--wa-color-purple);--wa-color-neutral-on:var(--wa-color-purple-on)}.wa-neutral-pink{--wa-color-neutral-95:var(--wa-color-pink-95);--wa-color-neutral-90:var(--wa-color-pink-90);--wa-color-neutral-80:var(--wa-color-pink-80);--wa-color-neutral-70:var(--wa-color-pink-70);--wa-color-neutral-60:var(--wa-color-pink-60);--wa-color-neutral-50:var(--wa-color-pink-50);--wa-color-neutral-40:var(--wa-color-pink-40);--wa-color-neutral-30:var(--wa-color-pink-30);--wa-color-neutral-20:var(--wa-color-pink-20);--wa-color-neutral-10:var(--wa-color-pink-10);--wa-color-neutral-05:var(--wa-color-pink-05);--wa-color-neutral:var(--wa-color-pink);--wa-color-neutral-on:var(--wa-color-pink-on)}}@layer wa-color-variant{:where(:root),.wa-success-green{--wa-color-success-95:var(--wa-color-green-95);--wa-color-success-90:var(--wa-color-green-90);--wa-color-success-80:var(--wa-color-green-80);--wa-color-success-70:var(--wa-color-green-70);--wa-color-success-60:var(--wa-color-green-60);--wa-color-success-50:var(--wa-color-green-50);--wa-color-success-40:var(--wa-color-green-40);--wa-color-success-30:var(--wa-color-green-30);--wa-color-success-20:var(--wa-color-green-20);--wa-color-success-10:var(--wa-color-green-10);--wa-color-success-05:var(--wa-color-green-05);--wa-color-success:var(--wa-color-green);--wa-color-success-on:var(--wa-color-green-on)}.wa-success-red{--wa-color-success-95:var(--wa-color-red-95);--wa-color-success-90:var(--wa-color-red-90);--wa-color-success-80:var(--wa-color-red-80);--wa-color-success-70:var(--wa-color-red-70);--wa-color-success-60:var(--wa-color-red-60);--wa-color-success-50:var(--wa-color-red-50);--wa-color-success-40:var(--wa-color-red-40);--wa-color-success-30:var(--wa-color-red-30);--wa-color-success-20:var(--wa-color-red-20);--wa-color-success-10:var(--wa-color-red-10);--wa-color-success-05:var(--wa-color-red-05);--wa-color-success:var(--wa-color-red);--wa-color-success-on:var(--wa-color-red-on)}.wa-success-orange{--wa-color-success-95:var(--wa-color-orange-95);--wa-color-success-90:var(--wa-color-orange-90);--wa-color-success-80:var(--wa-color-orange-80);--wa-color-success-70:var(--wa-color-orange-70);--wa-color-success-60:var(--wa-color-orange-60);--wa-color-success-50:var(--wa-color-orange-50);--wa-color-success-40:var(--wa-color-orange-40);--wa-color-success-30:var(--wa-color-orange-30);--wa-color-success-20:var(--wa-color-orange-20);--wa-color-success-10:var(--wa-color-orange-10);--wa-color-success-05:var(--wa-color-orange-05);--wa-color-success:var(--wa-color-orange);--wa-color-success-on:var(--wa-color-orange-on)}.wa-success-yellow{--wa-color-success-95:var(--wa-color-yellow-95);--wa-color-success-90:var(--wa-color-yellow-90);--wa-color-success-80:var(--wa-color-yellow-80);--wa-color-success-70:var(--wa-color-yellow-70);--wa-color-success-60:var(--wa-color-yellow-60);--wa-color-success-50:var(--wa-color-yellow-50);--wa-color-success-40:var(--wa-color-yellow-40);--wa-color-success-30:var(--wa-color-yellow-30);--wa-color-success-20:var(--wa-color-yellow-20);--wa-color-success-10:var(--wa-color-yellow-10);--wa-color-success-05:var(--wa-color-yellow-05);--wa-color-success:var(--wa-color-yellow);--wa-color-success-on:var(--wa-color-yellow-on)}.wa-success-cyan{--wa-color-success-95:var(--wa-color-cyan-95);--wa-color-success-90:var(--wa-color-cyan-90);--wa-color-success-80:var(--wa-color-cyan-80);--wa-color-success-70:var(--wa-color-cyan-70);--wa-color-success-60:var(--wa-color-cyan-60);--wa-color-success-50:var(--wa-color-cyan-50);--wa-color-success-40:var(--wa-color-cyan-40);--wa-color-success-30:var(--wa-color-cyan-30);--wa-color-success-20:var(--wa-color-cyan-20);--wa-color-success-10:var(--wa-color-cyan-10);--wa-color-success-05:var(--wa-color-cyan-05);--wa-color-success:var(--wa-color-cyan);--wa-color-success-on:var(--wa-color-cyan-on)}.wa-success-blue{--wa-color-success-95:var(--wa-color-blue-95);--wa-color-success-90:var(--wa-color-blue-90);--wa-color-success-80:var(--wa-color-blue-80);--wa-color-success-70:var(--wa-color-blue-70);--wa-color-success-60:var(--wa-color-blue-60);--wa-color-success-50:var(--wa-color-blue-50);--wa-color-success-40:var(--wa-color-blue-40);--wa-color-success-30:var(--wa-color-blue-30);--wa-color-success-20:var(--wa-color-blue-20);--wa-color-success-10:var(--wa-color-blue-10);--wa-color-success-05:var(--wa-color-blue-05);--wa-color-success:var(--wa-color-blue);--wa-color-success-on:var(--wa-color-blue-on)}.wa-success-indigo{--wa-color-success-95:var(--wa-color-indigo-95);--wa-color-success-90:var(--wa-color-indigo-90);--wa-color-success-80:var(--wa-color-indigo-80);--wa-color-success-70:var(--wa-color-indigo-70);--wa-color-success-60:var(--wa-color-indigo-60);--wa-color-success-50:var(--wa-color-indigo-50);--wa-color-success-40:var(--wa-color-indigo-40);--wa-color-success-30:var(--wa-color-indigo-30);--wa-color-success-20:var(--wa-color-indigo-20);--wa-color-success-10:var(--wa-color-indigo-10);--wa-color-success-05:var(--wa-color-indigo-05);--wa-color-success:var(--wa-color-indigo);--wa-color-success-on:var(--wa-color-indigo-on)}.wa-success-purple{--wa-color-success-95:var(--wa-color-purple-95);--wa-color-success-90:var(--wa-color-purple-90);--wa-color-success-80:var(--wa-color-purple-80);--wa-color-success-70:var(--wa-color-purple-70);--wa-color-success-60:var(--wa-color-purple-60);--wa-color-success-50:var(--wa-color-purple-50);--wa-color-success-40:var(--wa-color-purple-40);--wa-color-success-30:var(--wa-color-purple-30);--wa-color-success-20:var(--wa-color-purple-20);--wa-color-success-10:var(--wa-color-purple-10);--wa-color-success-05:var(--wa-color-purple-05);--wa-color-success:var(--wa-color-purple);--wa-color-success-on:var(--wa-color-purple-on)}.wa-success-pink{--wa-color-success-95:var(--wa-color-pink-95);--wa-color-success-90:var(--wa-color-pink-90);--wa-color-success-80:var(--wa-color-pink-80);--wa-color-success-70:var(--wa-color-pink-70);--wa-color-success-60:var(--wa-color-pink-60);--wa-color-success-50:var(--wa-color-pink-50);--wa-color-success-40:var(--wa-color-pink-40);--wa-color-success-30:var(--wa-color-pink-30);--wa-color-success-20:var(--wa-color-pink-20);--wa-color-success-10:var(--wa-color-pink-10);--wa-color-success-05:var(--wa-color-pink-05);--wa-color-success:var(--wa-color-pink);--wa-color-success-on:var(--wa-color-pink-on)}.wa-success-gray{--wa-color-success-95:var(--wa-color-gray-95);--wa-color-success-90:var(--wa-color-gray-90);--wa-color-success-80:var(--wa-color-gray-80);--wa-color-success-70:var(--wa-color-gray-70);--wa-color-success-60:var(--wa-color-gray-60);--wa-color-success-50:var(--wa-color-gray-50);--wa-color-success-40:var(--wa-color-gray-40);--wa-color-success-30:var(--wa-color-gray-30);--wa-color-success-20:var(--wa-color-gray-20);--wa-color-success-10:var(--wa-color-gray-10);--wa-color-success-05:var(--wa-color-gray-05);--wa-color-success:var(--wa-color-gray);--wa-color-success-on:var(--wa-color-gray-on)}}@layer wa-color-variant{:where(:root),.wa-warning-yellow{--wa-color-warning-95:var(--wa-color-yellow-95);--wa-color-warning-90:var(--wa-color-yellow-90);--wa-color-warning-80:var(--wa-color-yellow-80);--wa-color-warning-70:var(--wa-color-yellow-70);--wa-color-warning-60:var(--wa-color-yellow-60);--wa-color-warning-50:var(--wa-color-yellow-50);--wa-color-warning-40:var(--wa-color-yellow-40);--wa-color-warning-30:var(--wa-color-yellow-30);--wa-color-warning-20:var(--wa-color-yellow-20);--wa-color-warning-10:var(--wa-color-yellow-10);--wa-color-warning-05:var(--wa-color-yellow-05);--wa-color-warning:var(--wa-color-yellow);--wa-color-warning-on:var(--wa-color-yellow-on)}.wa-warning-red{--wa-color-warning-95:var(--wa-color-red-95);--wa-color-warning-90:var(--wa-color-red-90);--wa-color-warning-80:var(--wa-color-red-80);--wa-color-warning-70:var(--wa-color-red-70);--wa-color-warning-60:var(--wa-color-red-60);--wa-color-warning-50:var(--wa-color-red-50);--wa-color-warning-40:var(--wa-color-red-40);--wa-color-warning-30:var(--wa-color-red-30);--wa-color-warning-20:var(--wa-color-red-20);--wa-color-warning-10:var(--wa-color-red-10);--wa-color-warning-05:var(--wa-color-red-05);--wa-color-warning:var(--wa-color-red);--wa-color-warning-on:var(--wa-color-red-on)}.wa-warning-orange{--wa-color-warning-95:var(--wa-color-orange-95);--wa-color-warning-90:var(--wa-color-orange-90);--wa-color-warning-80:var(--wa-color-orange-80);--wa-color-warning-70:var(--wa-color-orange-70);--wa-color-warning-60:var(--wa-color-orange-60);--wa-color-warning-50:var(--wa-color-orange-50);--wa-color-warning-40:var(--wa-color-orange-40);--wa-color-warning-30:var(--wa-color-orange-30);--wa-color-warning-20:var(--wa-color-orange-20);--wa-color-warning-10:var(--wa-color-orange-10);--wa-color-warning-05:var(--wa-color-orange-05);--wa-color-warning:var(--wa-color-orange);--wa-color-warning-on:var(--wa-color-orange-on)}.wa-warning-green{--wa-color-warning-95:var(--wa-color-green-95);--wa-color-warning-90:var(--wa-color-green-90);--wa-color-warning-80:var(--wa-color-green-80);--wa-color-warning-70:var(--wa-color-green-70);--wa-color-warning-60:var(--wa-color-green-60);--wa-color-warning-50:var(--wa-color-green-50);--wa-color-warning-40:var(--wa-color-green-40);--wa-color-warning-30:var(--wa-color-green-30);--wa-color-warning-20:var(--wa-color-green-20);--wa-color-warning-10:var(--wa-color-green-10);--wa-color-warning-05:var(--wa-color-green-05);--wa-color-warning:var(--wa-color-green);--wa-color-warning-on:var(--wa-color-green-on)}.wa-warning-cyan{--wa-color-warning-95:var(--wa-color-cyan-95);--wa-color-warning-90:var(--wa-color-cyan-90);--wa-color-warning-80:var(--wa-color-cyan-80);--wa-color-warning-70:var(--wa-color-cyan-70);--wa-color-warning-60:var(--wa-color-cyan-60);--wa-color-warning-50:var(--wa-color-cyan-50);--wa-color-warning-40:var(--wa-color-cyan-40);--wa-color-warning-30:var(--wa-color-cyan-30);--wa-color-warning-20:var(--wa-color-cyan-20);--wa-color-warning-10:var(--wa-color-cyan-10);--wa-color-warning-05:var(--wa-color-cyan-05);--wa-color-warning:var(--wa-color-cyan);--wa-color-warning-on:var(--wa-color-cyan-on)}.wa-warning-blue{--wa-color-warning-95:var(--wa-color-blue-95);--wa-color-warning-90:var(--wa-color-blue-90);--wa-color-warning-80:var(--wa-color-blue-80);--wa-color-warning-70:var(--wa-color-blue-70);--wa-color-warning-60:var(--wa-color-blue-60);--wa-color-warning-50:var(--wa-color-blue-50);--wa-color-warning-40:var(--wa-color-blue-40);--wa-color-warning-30:var(--wa-color-blue-30);--wa-color-warning-20:var(--wa-color-blue-20);--wa-color-warning-10:var(--wa-color-blue-10);--wa-color-warning-05:var(--wa-color-blue-05);--wa-color-warning:var(--wa-color-blue);--wa-color-warning-on:var(--wa-color-blue-on)}.wa-warning-indigo{--wa-color-warning-95:var(--wa-color-indigo-95);--wa-color-warning-90:var(--wa-color-indigo-90);--wa-color-warning-80:var(--wa-color-indigo-80);--wa-color-warning-70:var(--wa-color-indigo-70);--wa-color-warning-60:var(--wa-color-indigo-60);--wa-color-warning-50:var(--wa-color-indigo-50);--wa-color-warning-40:var(--wa-color-indigo-40);--wa-color-warning-30:var(--wa-color-indigo-30);--wa-color-warning-20:var(--wa-color-indigo-20);--wa-color-warning-10:var(--wa-color-indigo-10);--wa-color-warning-05:var(--wa-color-indigo-05);--wa-color-warning:var(--wa-color-indigo);--wa-color-warning-on:var(--wa-color-indigo-on)}.wa-warning-purple{--wa-color-warning-95:var(--wa-color-purple-95);--wa-color-warning-90:var(--wa-color-purple-90);--wa-color-warning-80:var(--wa-color-purple-80);--wa-color-warning-70:var(--wa-color-purple-70);--wa-color-warning-60:var(--wa-color-purple-60);--wa-color-warning-50:var(--wa-color-purple-50);--wa-color-warning-40:var(--wa-color-purple-40);--wa-color-warning-30:var(--wa-color-purple-30);--wa-color-warning-20:var(--wa-color-purple-20);--wa-color-warning-10:var(--wa-color-purple-10);--wa-color-warning-05:var(--wa-color-purple-05);--wa-color-warning:var(--wa-color-purple);--wa-color-warning-on:var(--wa-color-purple-on)}.wa-warning-pink{--wa-color-warning-95:var(--wa-color-pink-95);--wa-color-warning-90:var(--wa-color-pink-90);--wa-color-warning-80:var(--wa-color-pink-80);--wa-color-warning-70:var(--wa-color-pink-70);--wa-color-warning-60:var(--wa-color-pink-60);--wa-color-warning-50:var(--wa-color-pink-50);--wa-color-warning-40:var(--wa-color-pink-40);--wa-color-warning-30:var(--wa-color-pink-30);--wa-color-warning-20:var(--wa-color-pink-20);--wa-color-warning-10:var(--wa-color-pink-10);--wa-color-warning-05:var(--wa-color-pink-05);--wa-color-warning:var(--wa-color-pink);--wa-color-warning-on:var(--wa-color-pink-on)}.wa-warning-gray{--wa-color-warning-95:var(--wa-color-gray-95);--wa-color-warning-90:var(--wa-color-gray-90);--wa-color-warning-80:var(--wa-color-gray-80);--wa-color-warning-70:var(--wa-color-gray-70);--wa-color-warning-60:var(--wa-color-gray-60);--wa-color-warning-50:var(--wa-color-gray-50);--wa-color-warning-40:var(--wa-color-gray-40);--wa-color-warning-30:var(--wa-color-gray-30);--wa-color-warning-20:var(--wa-color-gray-20);--wa-color-warning-10:var(--wa-color-gray-10);--wa-color-warning-05:var(--wa-color-gray-05);--wa-color-warning:var(--wa-color-gray);--wa-color-warning-on:var(--wa-color-gray-on)}}@layer wa-color-variant{:where(:root),.wa-danger-red{--wa-color-danger-95:var(--wa-color-red-95);--wa-color-danger-90:var(--wa-color-red-90);--wa-color-danger-80:var(--wa-color-red-80);--wa-color-danger-70:var(--wa-color-red-70);--wa-color-danger-60:var(--wa-color-red-60);--wa-color-danger-50:var(--wa-color-red-50);--wa-color-danger-40:var(--wa-color-red-40);--wa-color-danger-30:var(--wa-color-red-30);--wa-color-danger-20:var(--wa-color-red-20);--wa-color-danger-10:var(--wa-color-red-10);--wa-color-danger-05:var(--wa-color-red-05);--wa-color-danger:var(--wa-color-red);--wa-color-danger-on:var(--wa-color-red-on)}.wa-danger-orange{--wa-color-danger-95:var(--wa-color-orange-95);--wa-color-danger-90:var(--wa-color-orange-90);--wa-color-danger-80:var(--wa-color-orange-80);--wa-color-danger-70:var(--wa-color-orange-70);--wa-color-danger-60:var(--wa-color-orange-60);--wa-color-danger-50:var(--wa-color-orange-50);--wa-color-danger-40:var(--wa-color-orange-40);--wa-color-danger-30:var(--wa-color-orange-30);--wa-color-danger-20:var(--wa-color-orange-20);--wa-color-danger-10:var(--wa-color-orange-10);--wa-color-danger-05:var(--wa-color-orange-05);--wa-color-danger:var(--wa-color-orange);--wa-color-danger-on:var(--wa-color-orange-on)}.wa-danger-yellow{--wa-color-danger-95:var(--wa-color-yellow-95);--wa-color-danger-90:var(--wa-color-yellow-90);--wa-color-danger-80:var(--wa-color-yellow-80);--wa-color-danger-70:var(--wa-color-yellow-70);--wa-color-danger-60:var(--wa-color-yellow-60);--wa-color-danger-50:var(--wa-color-yellow-50);--wa-color-danger-40:var(--wa-color-yellow-40);--wa-color-danger-30:var(--wa-color-yellow-30);--wa-color-danger-20:var(--wa-color-yellow-20);--wa-color-danger-10:var(--wa-color-yellow-10);--wa-color-danger-05:var(--wa-color-yellow-05);--wa-color-danger:var(--wa-color-yellow);--wa-color-danger-on:var(--wa-color-yellow-on)}.wa-danger-green{--wa-color-danger-95:var(--wa-color-green-95);--wa-color-danger-90:var(--wa-color-green-90);--wa-color-danger-80:var(--wa-color-green-80);--wa-color-danger-70:var(--wa-color-green-70);--wa-color-danger-60:var(--wa-color-green-60);--wa-color-danger-50:var(--wa-color-green-50);--wa-color-danger-40:var(--wa-color-green-40);--wa-color-danger-30:var(--wa-color-green-30);--wa-color-danger-20:var(--wa-color-green-20);--wa-color-danger-10:var(--wa-color-green-10);--wa-color-danger-05:var(--wa-color-green-05);--wa-color-danger:var(--wa-color-green);--wa-color-danger-on:var(--wa-color-green-on)}.wa-danger-cyan{--wa-color-danger-95:var(--wa-color-cyan-95);--wa-color-danger-90:var(--wa-color-cyan-90);--wa-color-danger-80:var(--wa-color-cyan-80);--wa-color-danger-70:var(--wa-color-cyan-70);--wa-color-danger-60:var(--wa-color-cyan-60);--wa-color-danger-50:var(--wa-color-cyan-50);--wa-color-danger-40:var(--wa-color-cyan-40);--wa-color-danger-30:var(--wa-color-cyan-30);--wa-color-danger-20:var(--wa-color-cyan-20);--wa-color-danger-10:var(--wa-color-cyan-10);--wa-color-danger-05:var(--wa-color-cyan-05);--wa-color-danger:var(--wa-color-cyan);--wa-color-danger-on:var(--wa-color-cyan-on)}.wa-danger-blue{--wa-color-danger-95:var(--wa-color-blue-95);--wa-color-danger-90:var(--wa-color-blue-90);--wa-color-danger-80:var(--wa-color-blue-80);--wa-color-danger-70:var(--wa-color-blue-70);--wa-color-danger-60:var(--wa-color-blue-60);--wa-color-danger-50:var(--wa-color-blue-50);--wa-color-danger-40:var(--wa-color-blue-40);--wa-color-danger-30:var(--wa-color-blue-30);--wa-color-danger-20:var(--wa-color-blue-20);--wa-color-danger-10:var(--wa-color-blue-10);--wa-color-danger-05:var(--wa-color-blue-05);--wa-color-danger:var(--wa-color-blue);--wa-color-danger-on:var(--wa-color-blue-on)}.wa-danger-indigo{--wa-color-danger-95:var(--wa-color-indigo-95);--wa-color-danger-90:var(--wa-color-indigo-90);--wa-color-danger-80:var(--wa-color-indigo-80);--wa-color-danger-70:var(--wa-color-indigo-70);--wa-color-danger-60:var(--wa-color-indigo-60);--wa-color-danger-50:var(--wa-color-indigo-50);--wa-color-danger-40:var(--wa-color-indigo-40);--wa-color-danger-30:var(--wa-color-indigo-30);--wa-color-danger-20:var(--wa-color-indigo-20);--wa-color-danger-10:var(--wa-color-indigo-10);--wa-color-danger-05:var(--wa-color-indigo-05);--wa-color-danger:var(--wa-color-indigo);--wa-color-danger-on:var(--wa-color-indigo-on)}.wa-danger-purple{--wa-color-danger-95:var(--wa-color-purple-95);--wa-color-danger-90:var(--wa-color-purple-90);--wa-color-danger-80:var(--wa-color-purple-80);--wa-color-danger-70:var(--wa-color-purple-70);--wa-color-danger-60:var(--wa-color-purple-60);--wa-color-danger-50:var(--wa-color-purple-50);--wa-color-danger-40:var(--wa-color-purple-40);--wa-color-danger-30:var(--wa-color-purple-30);--wa-color-danger-20:var(--wa-color-purple-20);--wa-color-danger-10:var(--wa-color-purple-10);--wa-color-danger-05:var(--wa-color-purple-05);--wa-color-danger:var(--wa-color-purple);--wa-color-danger-on:var(--wa-color-purple-on)}.wa-danger-pink{--wa-color-danger-95:var(--wa-color-pink-95);--wa-color-danger-90:var(--wa-color-pink-90);--wa-color-danger-80:var(--wa-color-pink-80);--wa-color-danger-70:var(--wa-color-pink-70);--wa-color-danger-60:var(--wa-color-pink-60);--wa-color-danger-50:var(--wa-color-pink-50);--wa-color-danger-40:var(--wa-color-pink-40);--wa-color-danger-30:var(--wa-color-pink-30);--wa-color-danger-20:var(--wa-color-pink-20);--wa-color-danger-10:var(--wa-color-pink-10);--wa-color-danger-05:var(--wa-color-pink-05);--wa-color-danger:var(--wa-color-pink);--wa-color-danger-on:var(--wa-color-pink-on)}.wa-danger-gray{--wa-color-danger-95:var(--wa-color-gray-95);--wa-color-danger-90:var(--wa-color-gray-90);--wa-color-danger-80:var(--wa-color-gray-80);--wa-color-danger-70:var(--wa-color-gray-70);--wa-color-danger-60:var(--wa-color-gray-60);--wa-color-danger-50:var(--wa-color-gray-50);--wa-color-danger-40:var(--wa-color-gray-40);--wa-color-danger-30:var(--wa-color-gray-30);--wa-color-danger-20:var(--wa-color-gray-20);--wa-color-danger-10:var(--wa-color-gray-10);--wa-color-danger-05:var(--wa-color-gray-05);--wa-color-danger:var(--wa-color-gray);--wa-color-danger-on:var(--wa-color-gray-on)}}:where(:root),:host{--wa-color-red-gte-60:calc(100% - (clamp(0, 60 - var(--wa-color-red-key), 1) * 100%));--wa-color-orange-gte-60:calc(100% - (clamp(0, 60 - var(--wa-color-orange-key), 1) * 100%));--wa-color-yellow-gte-60:calc(100% - (clamp(0, 60 - var(--wa-color-yellow-key), 1) * 100%));--wa-color-green-gte-60:calc(100% - (clamp(0, 60 - var(--wa-color-green-key), 1) * 100%));--wa-color-cyan-gte-60:calc(100% - (clamp(0, 60 - var(--wa-color-cyan-key), 1) * 100%));--wa-color-blue-gte-60:calc(100% - (clamp(0, 60 - var(--wa-color-blue-key), 1) * 100%));--wa-color-indigo-gte-60:calc(100% - (clamp(0, 60 - var(--wa-color-indigo-key), 1) * 100%));--wa-color-purple-gte-60:calc(100% - (clamp(0, 60 - var(--wa-color-purple-key), 1) * 100%));--wa-color-pink-gte-60:calc(100% - (clamp(0, 60 - var(--wa-color-pink-key), 1) * 100%));--wa-color-gray-gte-60:calc(100% - (clamp(0, 60 - var(--wa-color-gray-key), 1) * 100%));--wa-color-red-on:color-mix(in oklab, var(--wa-color-red-10) var(--wa-color-red-gte-60), white);--wa-color-orange-on:color-mix(in oklab, var(--wa-color-orange-10) var(--wa-color-orange-gte-60), white);--wa-color-yellow-on:color-mix(in oklab, var(--wa-color-yellow-10) var(--wa-color-yellow-gte-60), white);--wa-color-green-on:color-mix(in oklab, var(--wa-color-green-10) var(--wa-color-green-gte-60), white);--wa-color-cyan-on:color-mix(in oklab, var(--wa-color-cyan-10) var(--wa-color-cyan-gte-60), white);--wa-color-blue-on:color-mix(in oklab, var(--wa-color-blue-10) var(--wa-color-blue-gte-60), white);--wa-color-indigo-on:color-mix(in oklab, var(--wa-color-indigo-10) var(--wa-color-indigo-gte-60), white);--wa-color-purple-on:color-mix(in oklab, var(--wa-color-purple-10) var(--wa-color-purple-gte-60), white);--wa-color-pink-on:color-mix(in oklab, var(--wa-color-pink-10) var(--wa-color-pink-gte-60), white);--wa-color-gray-on:color-mix(in oklab, var(--wa-color-gray-10) var(--wa-color-gray-gte-60), white)}@layer wa-color-palette{:where(:root),.wa-palette-default{--wa-color-red-95:#fff0ef ;--wa-color-red-90:#ffdedc ;--wa-color-red-80:#ffb8b6 ;--wa-color-red-70:#fd8f90 ;--wa-color-red-60:#f3676c ;--wa-color-red-50:#dc3146 ;--wa-color-red-40:#b30532 ;--wa-color-red-30:#8a132c ;--wa-color-red-20:#631323 ;--wa-color-red-10:#3e0913 ;--wa-color-red-05:#2a040b ;--wa-color-red:var(--wa-color-red-50);--wa-color-red-key:50;--wa-color-orange-95:#fff0e6 ;--wa-color-orange-90:#ffdfca ;--wa-color-orange-80:#ffbb94 ;--wa-color-orange-70:#ff9266 ;--wa-color-orange-60:#f46a45 ;--wa-color-orange-50:#cd491c ;--wa-color-orange-40:#9f3501 ;--wa-color-orange-30:#802700 ;--wa-color-orange-20:#601b00 ;--wa-color-orange-10:#3c0d00 ;--wa-color-orange-05:#280600 ;--wa-color-orange:var(--wa-color-orange-60);--wa-color-orange-key:60;--wa-color-yellow-95:#fef3cd ;--wa-color-yellow-90:#ffe495 ;--wa-color-yellow-80:#fac22b ;--wa-color-yellow-70:#ef9d00 ;--wa-color-yellow-60:#da7e00 ;--wa-color-yellow-50:#b45f04 ;--wa-color-yellow-40:#8c4602 ;--wa-color-yellow-30:#6f3601 ;--wa-color-yellow-20:#532600 ;--wa-color-yellow-10:#331600 ;--wa-color-yellow-05:#220c00 ;--wa-color-yellow:var(--wa-color-yellow-80);--wa-color-yellow-key:80;--wa-color-green-95:#e3f9e3 ;--wa-color-green-90:#c2f2c1 ;--wa-color-green-80:#93da98 ;--wa-color-green-70:#5dc36f ;--wa-color-green-60:#00ac49 ;--wa-color-green-50:#00883c ;--wa-color-green-40:#036730 ;--wa-color-green-30:#0a5027 ;--wa-color-green-20:#0a3a1d ;--wa-color-green-10:#052310 ;--wa-color-green-05:#031608 ;--wa-color-green:var(--wa-color-green-60);--wa-color-green-key:60;--wa-color-cyan-95:#e3f6fb ;--wa-color-cyan-90:#c5ecf7 ;--wa-color-cyan-80:#7fd6ec ;--wa-color-cyan-70:#2fbedc ;--wa-color-cyan-60:#00a3c0 ;--wa-color-cyan-50:#078098 ;--wa-color-cyan-40:#026274 ;--wa-color-cyan-30:#014c5b ;--wa-color-cyan-20:#003844 ;--wa-color-cyan-10:#002129 ;--wa-color-cyan-05:#00151b ;--wa-color-cyan:var(--wa-color-cyan-70);--wa-color-cyan-key:70;--wa-color-blue-95:#e8f3ff ;--wa-color-blue-90:#d1e8ff ;--wa-color-blue-80:#9fceff ;--wa-color-blue-70:#6eb3ff ;--wa-color-blue-60:#3e96ff ;--wa-color-blue-50:#0071ec ;--wa-color-blue-40:#0053c0 ;--wa-color-blue-30:#003f9c ;--wa-color-blue-20:#002d77 ;--wa-color-blue-10:#001a4e ;--wa-color-blue-05:#000f35 ;--wa-color-blue:var(--wa-color-blue-50);--wa-color-blue-key:50;--wa-color-indigo-95:#f0f2ff ;--wa-color-indigo-90:#dfe5ff ;--wa-color-indigo-80:#bcc7ff ;--wa-color-indigo-70:#9da9ff ;--wa-color-indigo-60:#808aff ;--wa-color-indigo-50:#6163f2 ;--wa-color-indigo-40:#4945cb ;--wa-color-indigo-30:#3933a7 ;--wa-color-indigo-20:#292381 ;--wa-color-indigo-10:#181255 ;--wa-color-indigo-05:#0d0a3a ;--wa-color-indigo:var(--wa-color-indigo-50);--wa-color-indigo-key:50;--wa-color-purple-95:#f7f0ff ;--wa-color-purple-90:#eedfff ;--wa-color-purple-80:#ddbdff ;--wa-color-purple-70:#ca99ff ;--wa-color-purple-60:#b678f5 ;--wa-color-purple-50:#9951db ;--wa-color-purple-40:#7936b3 ;--wa-color-purple-30:#612692 ;--wa-color-purple-20:#491870 ;--wa-color-purple-10:#2d0b48 ;--wa-color-purple-05:#1e0532 ;--wa-color-purple:var(--wa-color-purple-50);--wa-color-purple-key:50;--wa-color-pink-95:#feeff9 ;--wa-color-pink-90:#feddf0 ;--wa-color-pink-80:#fcb5d8 ;--wa-color-pink-70:#f78dbf ;--wa-color-pink-60:#e66ba3 ;--wa-color-pink-50:#c84382 ;--wa-color-pink-40:#9e2a6c ;--wa-color-pink-30:#7d1e58 ;--wa-color-pink-20:#5e1342 ;--wa-color-pink-10:#3c0828 ;--wa-color-pink-05:#28041a ;--wa-color-pink:var(--wa-color-pink-50);--wa-color-pink-key:50;--wa-color-gray-95:#f1f2f3 ;--wa-color-gray-90:#e4e5e9 ;--wa-color-gray-80:#c7c9d0 ;--wa-color-gray-70:#abaeb9 ;--wa-color-gray-60:#9194a2 ;--wa-color-gray-50:#717584 ;--wa-color-gray-40:#545868 ;--wa-color-gray-30:#424554 ;--wa-color-gray-20:#2f323f ;--wa-color-gray-10:#1b1d26 ;--wa-color-gray-05:#101219 ;--wa-color-gray:var(--wa-color-gray-40);--wa-color-gray-key:40}}@layer wa-theme{:where(:root),.wa-theme-default,.wa-light,.wa-dark .wa-invert,.wa-light .wa-theme-default,.wa-dark .wa-theme-default.wa-invert,.wa-dark .wa-theme-default .wa-invert{color-scheme:light;color:var(--wa-color-text-normal);--wa-color-surface-raised:white;--wa-color-surface-default:white;--wa-color-surface-lowered:var(--wa-color-neutral-95);--wa-color-surface-border:var(--wa-color-neutral-90);--wa-color-text-normal:var(--wa-color-neutral-10);--wa-color-text-quiet:var(--wa-color-neutral-40);--wa-color-text-link:var(--wa-color-brand-40);--wa-color-overlay-modal:color-mix(in oklab, var(--wa-color-neutral-05) 50%, transparent);--wa-color-overlay-inline:color-mix(in oklab, var(--wa-color-neutral-80) 25%, transparent);--wa-color-shadow:color-mix(       in oklab,       var(--wa-color-neutral-05) calc(var(--wa-shadow-blur-scale) * 4% + 8%),       transparent     );--wa-color-focus:var(--wa-color-brand-60);--wa-color-mix-hover:oklch(from currentColor calc(1 - l) c h) 10%;--wa-color-mix-active:var(--wa-color-surface-default) 10%;--wa-color-brand-fill-quiet:var(--wa-color-brand-95);--wa-color-brand-fill-normal:var(--wa-color-brand-90);--wa-color-brand-fill-loud:var(--wa-color-brand-50);--wa-color-brand-border-quiet:var(--wa-color-brand-90);--wa-color-brand-border-normal:var(--wa-color-brand-80);--wa-color-brand-border-loud:var(--wa-color-brand-60);--wa-color-brand-on-quiet:var(--wa-color-brand-40);--wa-color-brand-on-normal:var(--wa-color-brand-30);--wa-color-brand-on-loud:white;--wa-color-success-fill-quiet:var(--wa-color-success-95);--wa-color-success-fill-normal:var(--wa-color-success-90);--wa-color-success-fill-loud:var(--wa-color-success-50);--wa-color-success-border-quiet:var(--wa-color-success-90);--wa-color-success-border-normal:var(--wa-color-success-80);--wa-color-success-border-loud:var(--wa-color-success-60);--wa-color-success-on-quiet:var(--wa-color-success-40);--wa-color-success-on-normal:var(--wa-color-success-30);--wa-color-success-on-loud:white;--wa-color-warning-fill-quiet:var(--wa-color-warning-95);--wa-color-warning-fill-normal:var(--wa-color-warning-90);--wa-color-warning-fill-loud:var(--wa-color-warning-50);--wa-color-warning-border-quiet:var(--wa-color-warning-90);--wa-color-warning-border-normal:var(--wa-color-warning-80);--wa-color-warning-border-loud:var(--wa-color-warning-60);--wa-color-warning-on-quiet:var(--wa-color-warning-40);--wa-color-warning-on-normal:var(--wa-color-warning-30);--wa-color-warning-on-loud:white;--wa-color-danger-fill-quiet:var(--wa-color-danger-95);--wa-color-danger-fill-normal:var(--wa-color-danger-90);--wa-color-danger-fill-loud:var(--wa-color-danger-50);--wa-color-danger-border-quiet:var(--wa-color-danger-90);--wa-color-danger-border-normal:var(--wa-color-danger-80);--wa-color-danger-border-loud:var(--wa-color-danger-60);--wa-color-danger-on-quiet:var(--wa-color-danger-40);--wa-color-danger-on-normal:var(--wa-color-danger-30);--wa-color-danger-on-loud:white;--wa-color-neutral-fill-quiet:var(--wa-color-neutral-95);--wa-color-neutral-fill-normal:var(--wa-color-neutral-90);--wa-color-neutral-fill-loud:var(--wa-color-neutral-20);--wa-color-neutral-border-quiet:var(--wa-color-neutral-90);--wa-color-neutral-border-normal:var(--wa-color-neutral-80);--wa-color-neutral-border-loud:var(--wa-color-neutral-60);--wa-color-neutral-on-quiet:var(--wa-color-neutral-40);--wa-color-neutral-on-normal:var(--wa-color-neutral-30);--wa-color-neutral-on-loud:white;}.wa-dark,.wa-invert,.wa-dark .wa-theme-default,.wa-light .wa-theme-default.wa-invert,.wa-light .wa-theme-default .wa-invert{color-scheme:dark;color:var(--wa-color-text-normal);--wa-color-surface-raised:var(--wa-color-neutral-10);--wa-color-surface-default:var(--wa-color-neutral-05);--wa-color-surface-lowered:color-mix(in oklab, var(--wa-color-surface-default), black 20%);--wa-color-surface-border:var(--wa-color-neutral-20);--wa-color-text-normal:var(--wa-color-neutral-95);--wa-color-text-quiet:var(--wa-color-neutral-60);--wa-color-text-link:var(--wa-color-brand-70);--wa-color-overlay-modal:color-mix(in oklab, black 60%, transparent);--wa-color-overlay-inline:color-mix(in oklab, var(--wa-color-neutral-50) 10%, transparent);--wa-color-shadow:color-mix(       in oklab,       var(--wa-color-surface-lowered) calc(var(--wa-shadow-blur-scale) * 32% + 40%),       transparent     );--wa-color-focus:var(--wa-color-brand-60);--wa-color-mix-hover:oklch(from currentColor calc(1 - l) c h) 20%;--wa-color-mix-active:var(--wa-color-surface-default) 20%;--wa-color-brand-fill-quiet:var(--wa-color-brand-10);--wa-color-brand-fill-normal:var(--wa-color-brand-20);--wa-color-brand-fill-loud:var(--wa-color-brand-50);--wa-color-brand-border-quiet:var(--wa-color-brand-20);--wa-color-brand-border-normal:var(--wa-color-brand-30);--wa-color-brand-border-loud:var(--wa-color-brand-40);--wa-color-brand-on-quiet:var(--wa-color-brand-60);--wa-color-brand-on-normal:var(--wa-color-brand-70);--wa-color-brand-on-loud:white;--wa-color-success-fill-quiet:var(--wa-color-success-10);--wa-color-success-fill-normal:var(--wa-color-success-20);--wa-color-success-fill-loud:var(--wa-color-success-50);--wa-color-success-border-quiet:var(--wa-color-success-20);--wa-color-success-border-normal:var(--wa-color-success-30);--wa-color-success-border-loud:var(--wa-color-success-40);--wa-color-success-on-quiet:var(--wa-color-success-60);--wa-color-success-on-normal:var(--wa-color-success-70);--wa-color-success-on-loud:white;--wa-color-warning-fill-quiet:var(--wa-color-warning-10);--wa-color-warning-fill-normal:var(--wa-color-warning-20);--wa-color-warning-fill-loud:var(--wa-color-warning-50);--wa-color-warning-border-quiet:var(--wa-color-warning-20);--wa-color-warning-border-normal:var(--wa-color-warning-30);--wa-color-warning-border-loud:var(--wa-color-warning-40);--wa-color-warning-on-quiet:var(--wa-color-warning-60);--wa-color-warning-on-normal:var(--wa-color-warning-70);--wa-color-warning-on-loud:white;--wa-color-danger-fill-quiet:var(--wa-color-danger-10);--wa-color-danger-fill-normal:var(--wa-color-danger-20);--wa-color-danger-fill-loud:var(--wa-color-danger-50);--wa-color-danger-border-quiet:var(--wa-color-danger-20);--wa-color-danger-border-normal:var(--wa-color-danger-30);--wa-color-danger-border-loud:var(--wa-color-danger-40);--wa-color-danger-on-quiet:var(--wa-color-danger-60);--wa-color-danger-on-normal:var(--wa-color-danger-70);--wa-color-danger-on-loud:white;--wa-color-neutral-fill-quiet:var(--wa-color-neutral-10);--wa-color-neutral-fill-normal:var(--wa-color-neutral-20);--wa-color-neutral-fill-loud:var(--wa-color-neutral-90);--wa-color-neutral-border-quiet:var(--wa-color-neutral-20);--wa-color-neutral-border-normal:var(--wa-color-neutral-30);--wa-color-neutral-border-loud:var(--wa-color-neutral-40);--wa-color-neutral-on-quiet:var(--wa-color-neutral-60);--wa-color-neutral-on-normal:var(--wa-color-neutral-70);--wa-color-neutral-on-loud:var(--wa-color-neutral-05);}:where(:root),.wa-theme-default,.wa-light,.wa-dark,.wa-invert{font-family:var(--wa-font-family-body);--wa-font-family-body:ui-sans-serif, system-ui, sans-serif;--wa-font-family-heading:var(--wa-font-family-body);--wa-font-family-code:ui-monospace, monospace;--wa-font-family-longform:ui-serif, serif;--wa-font-size-scale:1;--wa-font-size-3xs:round(calc(var(--wa-font-size-2xs) / 1.125), 1px);--wa-font-size-2xs:round(calc(var(--wa-font-size-xs) / 1.125), 1px);--wa-font-size-xs:round(calc(var(--wa-font-size-s) / 1.125), 1px);--wa-font-size-s:round(calc(var(--wa-font-size-m) / 1.125), 1px);--wa-font-size-m:calc(1rem * var(--wa-font-size-scale));--wa-font-size-l:round(calc(var(--wa-font-size-m) * 1.125 * 1.125), 1px);--wa-font-size-xl:round(calc(var(--wa-font-size-l) * 1.125 * 1.125), 1px);--wa-font-size-2xl:round(calc(var(--wa-font-size-xl) * 1.125 * 1.125), 1px);--wa-font-size-3xl:round(calc(var(--wa-font-size-2xl) * 1.125 * 1.125), 1px);--wa-font-size-4xl:round(calc(var(--wa-font-size-3xl) * 1.125 * 1.125), 1px);--wa-font-size-5xl:round(calc(var(--wa-font-size-4xl) * 1.125 * 1.125), 1px);--wa-font-size-smaller:round(calc(1em / 1.125), 1px);--wa-font-size-larger:round(calc(1em * 1.125 * 1.125), 1px);--wa-font-weight-light:300;--wa-font-weight-normal:400;--wa-font-weight-semibold:500;--wa-font-weight-bold:600;--wa-font-weight-body:var(--wa-font-weight-normal);--wa-font-weight-heading:var(--wa-font-weight-bold);--wa-font-weight-code:var(--wa-font-weight-normal);--wa-font-weight-longform:var(--wa-font-weight-normal);--wa-font-weight-action:var(--wa-font-weight-semibold);--wa-line-height-condensed:1.2;--wa-line-height-normal:1.6;--wa-line-height-expanded:2;--wa-link-decoration-default:underline color-mix(in oklab, currentColor 70%, transparent) dotted;--wa-link-decoration-hover:underline;--wa-space-scale:1;--wa-space-3xs:calc(var(--wa-space-scale) * 0.125rem);--wa-space-2xs:calc(var(--wa-space-scale) * 0.25rem);--wa-space-xs:calc(var(--wa-space-scale) * 0.5rem);--wa-space-s:calc(var(--wa-space-scale) * 0.75rem);--wa-space-m:calc(var(--wa-space-scale) * 1rem);--wa-space-l:calc(var(--wa-space-scale) * 1.5rem);--wa-space-xl:calc(var(--wa-space-scale) * 2rem);--wa-space-2xl:calc(var(--wa-space-scale) * 2.5rem);--wa-space-3xl:calc(var(--wa-space-scale) * 3rem);--wa-space-4xl:calc(var(--wa-space-scale) * 4rem);--wa-space-5xl:calc(var(--wa-space-scale) * 5rem);--wa-content-spacing:var(--wa-space-l);--wa-border-style:solid;--wa-border-width-scale:1;--wa-border-width-s:calc(var(--wa-border-width-scale) * 0.0625rem);--wa-border-width-m:calc(var(--wa-border-width-scale) * 0.125rem);--wa-border-width-l:calc(var(--wa-border-width-scale) * 0.1875rem);--wa-border-radius-scale:1;--wa-border-radius-s:calc(var(--wa-border-radius-scale) * 0.1875rem);--wa-border-radius-m:calc(var(--wa-border-radius-scale) * 0.375rem);--wa-border-radius-l:calc(var(--wa-border-radius-scale) * 0.75rem);--wa-border-radius-pill:9999px;--wa-border-radius-circle:50%;--wa-border-radius-square:0px;--wa-focus-ring-style:solid;--wa-focus-ring-width:0.1875rem;--wa-focus-ring:var(--wa-focus-ring-style) var(--wa-focus-ring-width) var(--wa-color-focus);--wa-focus-ring-offset:0.0625rem;--wa-shadow-offset-x-scale:0;--wa-shadow-offset-x-s:calc(var(--wa-shadow-offset-x-scale) * 0.125rem);--wa-shadow-offset-x-m:calc(var(--wa-shadow-offset-x-scale) * 0.25rem);--wa-shadow-offset-x-l:calc(var(--wa-shadow-offset-x-scale) * 0.5rem);--wa-shadow-offset-y-scale:1;--wa-shadow-offset-y-s:calc(var(--wa-shadow-offset-y-scale) * 0.125rem);--wa-shadow-offset-y-m:calc(var(--wa-shadow-offset-y-scale) * 0.25rem);--wa-shadow-offset-y-l:calc(var(--wa-shadow-offset-y-scale) * 0.5rem);--wa-shadow-blur-scale:1;--wa-shadow-blur-s:calc(var(--wa-shadow-blur-scale) * 0.125rem);--wa-shadow-blur-m:calc(var(--wa-shadow-blur-scale) * 0.25rem);--wa-shadow-blur-l:calc(var(--wa-shadow-blur-scale) * 0.5rem);--wa-shadow-spread-scale:-0.5;--wa-shadow-spread-s:calc(var(--wa-shadow-spread-scale) * 0.125rem);--wa-shadow-spread-m:calc(var(--wa-shadow-spread-scale) * 0.25rem);--wa-shadow-spread-l:calc(var(--wa-shadow-spread-scale) * 0.5rem);--wa-shadow-s:var(--wa-shadow-offset-x-s) var(--wa-shadow-offset-y-s) var(--wa-shadow-blur-s)       var(--wa-shadow-spread-s) var(--wa-color-shadow);--wa-shadow-m:var(--wa-shadow-offset-x-m) var(--wa-shadow-offset-y-m) var(--wa-shadow-blur-m)       var(--wa-shadow-spread-m) var(--wa-color-shadow);--wa-shadow-l:var(--wa-shadow-offset-x-l) var(--wa-shadow-offset-y-l) var(--wa-shadow-blur-l)       var(--wa-shadow-spread-l) var(--wa-color-shadow);--wa-transition-easing:ease;--wa-transition-slow:300ms;--wa-transition-normal:150ms;--wa-transition-fast:75ms;--wa-form-control-background-color:var(--wa-color-surface-default);--wa-form-control-border-color:var(--wa-color-neutral-border-loud);--wa-form-control-border-style:var(--wa-border-style);--wa-form-control-border-width:var(--wa-border-width-s);--wa-form-control-border-radius:var(--wa-border-radius-m);--wa-form-control-activated-color:var(--wa-color-brand-fill-loud);--wa-form-control-label-color:var(--wa-color-text-normal);--wa-form-control-label-font-weight:var(--wa-font-weight-semibold);--wa-form-control-label-line-height:var(--wa-line-height-condensed);--wa-form-control-value-color:var(--wa-color-text-normal);--wa-form-control-value-font-weight:var(--wa-font-weight-body);--wa-form-control-value-line-height:var(--wa-line-height-condensed);--wa-form-control-hint-color:var(--wa-color-text-quiet);--wa-form-control-hint-font-weight:var(--wa-font-weight-body);--wa-form-control-hint-line-height:var(--wa-line-height-normal);--wa-form-control-placeholder-color:var(--wa-color-gray-50);--wa-form-control-required-content:'*';--wa-form-control-required-content-color:inherit;--wa-form-control-required-content-offset:0.1em;--wa-form-control-padding-block:0.75em;--wa-form-control-padding-inline:1em;--wa-form-control-height:round(       calc(2 * var(--wa-form-control-padding-block) + 1em * var(--wa-form-control-value-line-height)),       1px     );--wa-form-control-toggle-size:round(1.25em, 1px);--wa-button-transform-hover:none;--wa-button-transform-active:scale(0.9875);--wa-panel-border-style:var(--wa-border-style);--wa-panel-border-width:var(--wa-border-width-s);--wa-panel-border-radius:var(--wa-border-radius-l);--wa-tooltip-arrow-size:0.375rem;--wa-tooltip-background-color:var(--wa-color-text-normal);--wa-tooltip-border-color:var(--wa-tooltip-background-color);--wa-tooltip-border-style:var(--wa-border-style);--wa-tooltip-border-width:var(--wa-border-width-s);--wa-tooltip-border-radius:var(--wa-border-radius-s);--wa-tooltip-content-color:var(--wa-color-surface-default);--wa-tooltip-font-size:var(--wa-font-size-s);--wa-tooltip-line-height:var(--wa-line-height-normal);}:is(html,body):has(wa-page){min-height:100%;padding:0;margin:0}}wa-input[aria-invalid='true']::part(base),wa-textarea[aria-invalid='true']::part(base),wa-time-input[aria-invalid='true']::part(base),wa-select[aria-invalid='true']::part(combobox){border-color:var(--ir-color-border-error, var(--wa-color-danger-border-loud));outline-color:var(--ir-color-border-error, var(--wa-color-danger-border-loud));border-top-width:var(--error-border-width) !important;border-inline-start-width:var(--error-border-width) !important;border-inline-end-width:var(--error-border-width) !important;border-bottom-width:var(--error-border-width) !important}wa-time-input[aria-invalid='true']:not(:focus-within)::part(base){outline-color:transparent}wa-switch{--wa-form-control-activated-color:var(--wa-color-success-fill-loud)}:dir(rtl) .toast-close-button{right:auto;left:-0.3em;float:left}:dir(rtl) #toast-container>div{direction:rtl;padding:15px 50px 15px 15px;background-position:right 15px center}:dir(rtl) #toast-container.toast-top-left,:dir(rtl) #toast-container.toast-bottom-left{left:auto;right:12px}:dir(rtl) #toast-container.toast-top-right,:dir(rtl) #toast-container.toast-bottom-right{right:auto;left:12px}:dir(rtl) .toast-progress{left:auto;right:0}:dir(rtl)>wa-time-input{direction:rtl}:dir(rtl)>wa-time-input::part(input){direction:ltr;justify-content:flex-end}:dir(rtl)>wa-time-input::part(columns){direction:ltr}.ir-dialog__footer{display:flex;align-items:center;gap:1rem;justify-content:flex-end;width:100%}.dialog__loader-container{display:flex;flex-direction:column;justify-content:center;align-items:center;height:100%;width:100%;min-height:50px;min-width:31rem}#dialog-overview::part(title){color:var(--wa-color-text-normal);text-align:start}.ir__drawer{--size:var(--ir-drawer-width, 40rem);text-align:start !important}.ir__drawer::part(header){border-bottom:1px solid var(--wa-color-surface-border);padding-bottom:calc(var(--spacing) / 2);color:var(--wa-color-text-normal);background-color:var(--ir-drawer-background-color, var(--wa-color-surface-default))}.ir__drawer::part(title){text-align:start}.ir__drawer::part(body){background-color:var(--ir-drawer-background-color, var(--wa-color-surface-default));padding:0;padding-inline-start:var(--ir-drawer-padding-inline-start, var(--ir-drawer-padding-left, var(--spacing)));padding-inline-end:var(--ir-drawer-padding-inline-end, var(--ir-drawer-padding-right, var(--spacing)));padding-top:var(--ir-drawer-padding-top, var(--spacing));padding-bottom:var(--ir-drawer-padding-bottom, var(--spacing))}.ir__drawer::part(footer){background-color:var(--ir-drawer-background-color, var(--wa-color-surface-default));padding-top:calc(var(--spacing) / 2);border-top:1px solid var(--wa-color-surface-border)}.ir__drawer-footer{display:flex;align-items:center;gap:1rem;width:100%}.ir__drawer-footer>*{flex:1 1 0%}.drawer__loader-container{display:flex;flex-direction:column;justify-content:center;align-items:center;height:100%;width:100%}.my-custom-style{background:#000;color:white}html:dir(rtl),body:dir(rtl){direction:rtl !important;text-align:start}:root{--ir-color-muted-background:#f2f3f8;--ir-color-loader:rgba(255, 255, 255, 0.2);--error-border-width:2px;--ir-color-border-error:var(--wa-color-danger-border-loud)}.wa-dark{--ir-color-loader:rgba(0, 0, 0, 0.2);--ir-color-muted-background:#12141a;--ir-color-muted-background:#07090d}body{background-color:var(--ir-color-muted-background) !important;color:var(--wa-color-text-normal)}h1,h2,h3,h4,h5,h6{color:var(--wa-color-text-normal) !important}html{font-size:14px !important}.truncate{overflow:hidden !important;text-overflow:ellipsis !important;white-space:nowrap !important}.ir-page__container{display:flex;flex-direction:column;gap:var(--wa-space-l, 1.5rem);padding:var(--wa-space-l);position:relative}.ir-price{font-family:inherit;font-size:1rem;font-weight:800;text-align:end;white-space:nowrap;color:var(--wa-color-text-normal);margin:0;padding:0}.page-title{font-family:var(--wa-font-family-heading);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed);text-wrap:balance;font-size:var(--wa-font-size-xl);margin:0;padding:0}:root{--wa-form-control-required-content-color:var(--wa-color-danger-border-loud, #f3676c)}.label-on-left{display:grid;gap:var(--wa-space-m)}wa-card::part(base){box-sizing:border-box}@media (min-width: 768px){.label-on-left{align-items:center;grid-template-columns:auto 1fr}.label-on-left wa-switch::part(base),.label-on-left wa-select::part(form-control),.label-on-left wa-select,.label-on-left wa-switch,.label-on-left wa-input,.label-on-left wa-textarea{grid-column:1 / -1;grid-row-end:span 2;display:grid;grid-template-columns:subgrid;gap:0 var(--wa-space-l);align-items:center}.label-on-left wa-switch::part(base){flex-direction:row-reverse}.label-on-left wa-switch::part(base)>*{justify-self:flex-start;justify-content:flex-start}.label-on-left ::part(label){justify-content:flex-end}.label-on-left ::part(hint){grid-column:2}}.ir-preview-print-container{position:fixed;inset:0;opacity:0;pointer-events:none;z-index:-1}.sr-only{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip-path:inset(50%);white-space:nowrap;border-width:0}@media print{body.ir-preview-dialog-print-mode{background:#fff !important}body.ir-preview-dialog-print-mode>*:not(.ir-preview-print-container){display:none !important}body.ir-preview-dialog-print-mode .ir-preview-print-container{opacity:1;pointer-events:auto;position:static;z-index:auto;width:100%;min-height:auto;margin:0 auto;padding:1.5rem;box-sizing:border-box}}@page {margin:0.5in}.ir__field-group{display:flex;width:100%}.ir__field-group>:first-child::part(base),.ir__field-group>:first-child::part(combobox){border-start-end-radius:0;border-end-end-radius:0}.ir__field-group>:first-child{z-index:1}.ir__field-group .--grow{flex:1 1 0%}.ir__field-group>:last-child::part(base),.ir__field-group>:last-child::part(combobox){border-start-start-radius:0;border-end-start-radius:0;border-inline-start-width:0}.ir__field-group>:not(:first-child):not(:last-child)::part(combobox),.ir__field-group>:not(:first-child):not(:last-child)::part(base){border-radius:0;border-inline-start:0}.ir__field-group>:not(:first-child):not(:last-child)[open],.ir__field-group>:not(:first-child):not(:last-child):focus-within,.ir__field-group>:not(:first-child):not(:last-child):focus-visible,.ir__field-group>:last-child[open],.ir__field-group>:last-child:focus-visible,.ir__field-group>:last-child:focus-within{z-index:2}.ir-flip-rtl:dir(rtl){scale:-1 1}`;

const IrCommon = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    extraResources = '';
    disableResourceInjection;
    resources = onlineResources;
    componentWillLoad() {
        this.parseRefs();
    }
    componentDidLoad() {
        this.initializeStyles();
        this.loadArabicFont();
    }
    hrefsChanged() {
        this.parseRefs();
        this.initializeStyles();
    }
    parseRefs() {
        if (this.disableResourceInjection) {
            return;
        }
        if (this.extraResources !== '')
            this.resources.push(JSON.parse(this.extraResources));
    }
    appendTag(tagName, attributes) {
        const tag = document.createElement(tagName);
        const selectorParts = [];
        Object.keys(attributes).forEach(attr => {
            tag.setAttribute(attr, attributes[attr]);
            selectorParts.push(`[${attr}="${attributes[attr]}"]`);
        });
        const selector = `${tagName}${selectorParts.join('')}`;
        const existingTag = document.querySelector(selector);
        if (!existingTag) {
            document.head.appendChild(tag);
        }
    }
    initializeStyles() {
        if (this.disableResourceInjection) {
            return;
        }
        this.resources.forEach(res => {
            if (res.isCSS) {
                this.appendTag('link', {
                    href: res.link,
                    rel: 'stylesheet',
                    type: 'text/css',
                });
            }
            if (res.isJS) {
                this.appendTag('script', {
                    src: res.link,
                });
            }
        });
    }
    loadArabicFont() {
        this.appendTag('link', { rel: 'preconnect', href: 'https://fonts.googleapis.com' });
        this.appendTag('link', { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' });
        this.appendTag('link', { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Cairo:wght@200..1000&display=swap' });
        const styleId = 'ir-arabic-font';
        if (document.getElementById(styleId)) {
            return;
        }
        const style = document.createElement('style');
        style.id = styleId;
        style.textContent = `:lang(ar):not(i, [class^="la-"], [class*=" la-"], [class^="ft-"], [class*=" ft-"], [class^="fa-"], [class*=" fa-"]) { font-family: "Cairo", sans-serif !important; }`;
        document.head.appendChild(style);
    }
    render() {
        return null;
    }
    static get watchers() { return {
        "extraResources": [{
                "hrefsChanged": 0
            }]
    }; }
};
IrCommon.style = appCss();

const irCoordinateFieldsCss = () => `.sc-ir-coordinate-fields-h{display:grid;grid-column:span 2;grid-template-columns:repeat(2, minmax(0, 1fr)) auto;align-items:end;column-gap:var(--wa-space-m)}.map-button.sc-ir-coordinate-fields{margin-inline-start:calc(var(--wa-space-xs) - var(--wa-space-m))}.hint.sc-ir-coordinate-fields{grid-column:1 / -1;margin:var(--wa-space-2xs) 0 0;color:var(--wa-form-control-hint-color);font-size:var(--wa-font-size-xs);line-height:var(--wa-form-control-hint-line-height)}.hint--error.sc-ir-coordinate-fields{color:var(--wa-color-danger-on-quiet)}`;

const IrCoordinateFields = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.coordinatesChange = index.createEvent(this, "coordinatesChange", 7);
    }
    latitude;
    longitude;
    /**
     * The coordinates exactly as typed. Kept apart from the numbers because those drop what is
     * still being typed: "26.", on the way to "26.9", would be written back as "26".
     */
    text = { latitude: '', longitude: '' };
    /** Whether the last text pasted was a link without coordinates in it. */
    isLinkRefused = false;
    /** Carries only what changed: one axis, or both from a link. Null when the text is not a number. */
    coordinatesChange;
    mapButtonId = `map-button__id-${v4.v4()}`;
    componentWillLoad() {
        this.text = { latitude: this.latitude?.toString() ?? '', longitude: this.longitude?.toString() ?? '' };
    }
    /** A Google Maps link pasted in either input fills both. Any other text is pasted as usual. */
    handlePaste = (event) => {
        const pasted = event.clipboardData?.getData('text') ?? '';
        const coordinates = parseCoordinates(pasted);
        this.isLinkRefused = !coordinates && isLink(pasted);
        if (coordinates || this.isLinkRefused)
            event.preventDefault();
        if (!coordinates)
            return;
        this.text = { latitude: coordinates.latitude.toString(), longitude: coordinates.longitude.toString() };
        this.coordinatesChange.emit(coordinates);
    };
    renderField(axis, label) {
        return (index.h("ir-validator", { schema: PoiBaseSchema.shape[axis], value: this[axis], valueEvent: "" }, index.h("ir-input", { label: label, inputmode: "decimal", value: this.text[axis], "onText-change": (e) => {
                this.isLinkRefused = false;
                this.text = { ...this.text, [axis]: e.detail };
                this.coordinatesChange.emit({ [axis]: parseCoordinate(e.detail) });
            } })));
    }
    renderMapButton() {
        const label = t.t('Lcz_ViewOnGoogleMaps', { fallback: 'View on Google Maps' });
        const url = getGoogleMapsUrl(this);
        return [
            // Its show and hide events would reach the drawer around it, which takes them for its own.
            index.h("wa-tooltip", { for: this.mapButtonId, "onwa-show": e => e.stopPropagation(), "onwa-hide": e => e.stopPropagation() }, label),
            index.h("ir-custom-button", { id: this.mapButtonId, class: "map-button", variant: "neutral", appearance: "outlined", disabled: !url, href: url, target: "_blank", rel: "noopener noreferrer", "data-testid": "view-on-google-maps" }, index.h("wa-icon", { name: "map-location-dot", label: label })),
        ];
    }
    render() {
        return (index.h(index.Host, { key: '91032a27d800342a1eac570256d960e5978cb500', onPaste: this.handlePaste }, this.renderField('latitude', t.t('Lcz_Latitude', { fallback: 'Latitude' })), this.renderField('longitude', t.t('Lcz_Longitude', { fallback: 'Longitude' })), this.renderMapButton(), index.h("p", { key: 'd674124aa6e4eacd16c497c7fc8909e49174e26e', class: { 'hint': true, 'hint--error': this.isLinkRefused }, role: "status" }, this.isLinkRefused
            ? t.t('Lcz_LinkWithoutCoordinates', { fallback: 'This link has no coordinates in it. Open it, then copy the full address from your browser.' })
            : t.t('Lcz_PasteGoogleMapsLink', { fallback: 'You can paste a Google Maps link in either field.' }))));
    }
};
IrCoordinateFields.style = irCoordinateFieldsCss();

/**
 * Keeps `--viewport-top` on the element set to where it starts on the page, in pixels, so its
 * stylesheet can size it to the space left below. Returns a function that stops it.
 */
function trackViewportTop(element) {
    let observer;
    let watched = '';
    const update = () => {
        const { top } = element.getBoundingClientRect();
        element.style.setProperty('--viewport-top', `${Math.round(top + window.scrollY)}px`);
        // No event says that something above has pushed the element. So the observed area is cropped to exactly
        // where the element is now: any move takes part of it outside, which is reported.
        const now = element.getBoundingClientRect();
        const rootMargin = `${-Math.floor(now.top)}px 0px ${-Math.floor(window.innerHeight - now.bottom)}px 0px`;
        // Every observer reports once when it starts. Unless something moved, that must not start another.
        if (rootMargin === watched)
            return;
        watched = rootMargin;
        observer?.disconnect();
        observer = new IntersectionObserver(update, { rootMargin, threshold: 1 });
        observer.observe(element);
    };
    update();
    window.addEventListener('resize', update);
    return () => {
        observer?.disconnect();
        window.removeEventListener('resize', update);
    };
}

const irCountriesCss = () => `.sc-ir-countries-h{display:block}.countries__card.sc-ir-countries{height:calc(100dvh - var(--viewport-top, 0px) - var(--wa-space-l));min-height:20rem;background-color:var(--wa-color-surface-default, white);overflow:clip}.countries__card.sc-ir-countries::part(body),.countries__card.sc-ir-countries [part~="body"]{flex:1 1 0%;min-height:0;padding:0}ir-country-editor-drawer.sc-ir-countries{position:absolute}`;

const IrCountries = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    /** Authentication token issued by the PMS backend. Nothing loads until it is set. */
    ticket;
    /** Overrides the default API base URL. */
    baseurl;
    /** Two-letter language code used for translations. */
    language = 'en';
    isLoading = true;
    /** The countries as last saved, or null until they are loaded. */
    countries = null;
    /** Why the countries could not be loaded. */
    loadError = '';
    /** Edits made in the table that are not saved yet, oldest first. */
    pendingChanges = [];
    setup = { currencies: [], levelTwoNamings: [], gmtOffsets: [], marketplaces: [] };
    isEditorOpen = false;
    /** The country being edited, or null while creating one. */
    selectedCountry = null;
    apiClientService = new ApiClient.ApiClient();
    countriesService = new CountriesService();
    languageSync = new languageSync.LanguageSync(locale_controller.SCREEN_TABLES.countries, () => this.load());
    /** Loads and saves of countries, one at a time. Settles once every one so far has succeeded or failed. */
    queue = Promise.resolve();
    cardRef;
    /** The card being tracked. Loading again, on a language switch, replaces it. */
    trackedCard;
    stopTracking;
    componentWillLoad() {
        this.authenticate();
    }
    componentDidLoad() {
        this.languageSync.connect();
    }
    disconnectedCallback() {
        this.languageSync.disconnect();
        this.stopTracking?.();
    }
    componentDidRender() {
        if (this.cardRef === this.trackedCard)
            return;
        this.stopTracking?.();
        this.trackedCard = this.cardRef;
        this.stopTracking = this.cardRef && trackViewportTop(this.cardRef);
    }
    handleLanguageChange(next, previous) {
        this.languageSync.propChanged(next, previous);
    }
    handleTicketChange(next, previous) {
        if (next !== previous)
            this.authenticate();
    }
    authenticate() {
        if (!this.ticket)
            return;
        if (this.baseurl)
            this.apiClientService.setBaseUrl(this.baseurl);
        this.apiClientService.setApiClient(this.ticket);
        this.load();
    }
    async load() {
        this.isLoading = !this.countries;
        // Started first: it selects the language the other requests are sent in. Without labels there are still the fallbacks.
        const labels = locale_controller.LocaleController.load({ language: this.language, tables: locale_controller.SCREEN_TABLES.countries }).catch(error => console.error(error));
        this.loadSetup();
        // In turn with the saves: countries read before a save must not replace what it saved.
        this.queue = this.queue.then(() => this.loadCountries());
        await Promise.all([this.queue, labels]);
        this.isLoading = false;
    }
    async loadCountries() {
        try {
            this.countries = await this.countriesService.getCountries();
        }
        catch (error) {
            console.error(error);
            this.loadError = error instanceof InterceptorError.InterceptorError ? error.message : t.t('Lcz_SomethingWentWrong', { fallback: 'Something went wrong' });
        }
    }
    /** Loads the lists of the pickers. The page does not wait for them: each fills in when it arrives. */
    loadSetup() {
        this.loadList('currencies', this.countriesService.getCurrencies());
        this.loadList('levelTwoNamings', this.countriesService.getLevelTwoNamings());
        this.loadList('gmtOffsets', this.countriesService.getGmtOffsets());
        this.loadList('marketplaces', this.countriesService.getMarketplaces());
    }
    async loadList(name, request) {
        try {
            const list = await request;
            this.setup = { ...this.setup, [name]: list };
        }
        catch (error) {
            console.error(error);
        }
    }
    /**
     * Takes over what a save returned. A country can create marketplaces, and rename those that other countries share.
     * Without a country, its new items have ids only the backend knows, so everything is read again.
     */
    async storeCountry(saved) {
        if (!saved) {
            await Promise.all([this.loadCountries(), this.loadList('marketplaces', this.countriesService.getMarketplaces())]);
            return;
        }
        this.countries = upsertById(this.countries, saved).map(country => withMarketplaceNames(country, saved.marketplaces));
        this.setup = { ...this.setup, marketplaces: saved.marketplaces.reduce(upsertById, this.setup.marketplaces) };
    }
    /** The countries with the pending edits applied, so an edit shows at once, and is gone if its save fails. */
    get editedCountries() {
        return this.pendingChanges.reduce((countries, { id, changes }) => countries.map(country => (country.id === id ? { ...country, ...changes } : country)), this.countries);
    }
    /** Saves one edit at a time, so each builds on the outcome of the one before. */
    handleCountryChange(change) {
        this.pendingChanges = [...this.pendingChanges, change];
        this.queue = this.queue.then(() => this.saveCountryChange(change));
    }
    async saveCountryChange(change) {
        try {
            const country = this.countries.find(({ id }) => id === change.id);
            await this.storeCountry(await this.countriesService.saveCountry({ ...country, ...change.changes }));
            utils.showToast({ type: 'success', description: '', title: t.t('Lcz_SavedSuccessfully', { fallback: 'Saved Successfully' }) });
        }
        catch (error) {
            // `ir-interceptor` has told the user why.
            console.error(error);
        }
        finally {
            this.pendingChanges = this.pendingChanges.filter(pending => pending !== change);
        }
    }
    /** Waits for the edits made in the table, or the drawer would open on, and save back, the values before them. */
    async editCountry({ id }) {
        await this.queue;
        this.openEditor(this.countries.find(country => country.id === id));
    }
    openEditor(country) {
        this.selectedCountry = country;
        this.isEditorOpen = true;
    }
    render() {
        if (this.isLoading) {
            return index.h("ir-loading-screen", null);
        }
        if (!this.countries) {
            return (index.h("ir-page", { label: t.t('Lcz_Countries', { fallback: 'Countries' }), "data-testid": "ir-countries" }, index.h("wa-card", { appearance: "plain" }, index.h("ir-empty-state", { message: this.loadError }))));
        }
        return (index.h("ir-page", { label: t.t('Lcz_Countries', { fallback: 'Countries' }), "data-testid": "ir-countries" }, index.h("ir-custom-button", { slot: "page-header", variant: "brand", onClickHandler: () => this.openEditor(null) }, index.h("wa-icon", { name: "plus", slot: "start" }), t.t('Lcz_NewCountry', { fallback: 'New country' })), index.h("wa-card", { appearance: "plain", class: "countries__card", ref: el => (this.cardRef = el) }, index.h("ir-countries-table", { countries: this.editedCountries, setup: this.setup, onEditCountry: e => this.editCountry(e.detail), onCountryChange: e => this.handleCountryChange(e.detail) })), index.h("ir-country-editor-drawer", { open: this.isEditorOpen, country: this.selectedCountry, setup: this.setup, countries: this.countries, onCountrySaved: e => (this.queue = this.queue.then(() => this.storeCountry(e.detail))), onCountryEditorClose: () => (this.isEditorOpen = false) })));
    }
    static get watchers() { return {
        "language": [{
                "handleLanguageChange": 0
            }],
        "ticket": [{
                "handleTicketChange": 0
            }]
    }; }
};
IrCountries.style = irCountriesCss();

const irCountriesTableCss = () => `.sc-ir-countries-table-h{--ir-cell-padding:0.5rem 1rem}.table--container.sc-ir-countries-table{overflow-x:auto}.table--container.sc-ir-countries-table,.data-table.sc-ir-countries-table{height:100%}.ir-table-row.sc-ir-countries-table td.sc-ir-countries-table{padding:var(--ir-cell-padding) !important;text-align:start;z-index:2;background-color:var(--wa-color-surface-default);white-space:nowrap;color:var(--wa-color-text-normal);box-sizing:border-box;transition-duration:var(--wa-transition-fast)}.table.sc-ir-countries-table td.sc-ir-countries-table{border-top:0;border-bottom:1px solid var(--wa-color-neutral-border-quiet, #abaeb9);transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.table.sc-ir-countries-table tbody.sc-ir-countries-table tr.sc-ir-countries-table:last-child>td.sc-ir-countries-table{border-bottom:0 !important}.cell--align-start.sc-ir-countries-table{text-align:start !important}.cell--align-center.sc-ir-countries-table{text-align:center !important}.cell--align-end.sc-ir-countries-table{text-align:end !important}.table.sc-ir-countries-table thead.sc-ir-countries-table th.sc-ir-countries-table{border:none !important;background:color-mix(in oklab, var(--wa-color-neutral-fill-quiet, #f1f2f3) 60%, transparent);color:var(--wa-color-neutral-on-quiet);padding:0.5rem 1rem !important;text-align:start}.data-table.sc-ir-countries-table thead.sc-ir-countries-table th.sc-ir-countries-table{box-sizing:border-box;background:var(--wa-color-surface-default) !important;padding-top:0.5rem !important;padding-bottom:0.5rem !important;border-bottom:var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-neutral-border-normal) !important;color:var(--wa-color-text-normal)}.empty-row.sc-ir-countries-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.sortable.sc-ir-countries-table,.ir-table-row.sc-ir-countries-table{transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.sortable.sc-ir-countries-table{text-transform:capitalize;cursor:pointer}.table.sc-ir-countries-table thead.sc-ir-countries-table th.sortable.sc-ir-countries-table{transition-property:background, border, box-shadow, color;transition-duration:var(--wa-transition-fast);transition-timing-function:var(--wa-transition-easing)}.table.sc-ir-countries-table thead.sc-ir-countries-table th.sortable.sc-ir-countries-table:hover{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.table.sc-ir-countries-table thead.sc-ir-countries-table th.sortable.sc-ir-countries-table:active{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.sortable.sc-ir-countries-table:active{color:#212529;background-color:#e2e8f0;border-color:#d3d9df}.sortable.sc-ir-countries-table svg.sc-ir-countries-table{color:var(--wa-color-brand-fill-loud)}.ir-table-row.sc-ir-countries-table:hover td.sc-ir-countries-table{background:var(--wa-color-neutral-fill-quiet, #f1f2f3) !important}.--clickable.ir-table-row.sc-ir-countries-table:hover td.sc-ir-countries-table{background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.--clickable.ir-table-row.sc-ir-countries-table:active td.sc-ir-countries-table{background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.selected.sc-ir-countries-table td.sc-ir-countries-table{background:var(--wa-color-brand-fill-quiet) !important;border-color:var(--wa-color-neutral-border-quiet) !important;color:var(--gray-dark) !important;transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.selected.ir-table-row.sc-ir-countries-table:hover td.sc-ir-countries-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-hover)) !important}.selected.ir-table-row.sc-ir-countries-table:active td.sc-ir-countries-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-active)) !important}.data-table.sc-ir-countries-table .empty-row.sc-ir-countries-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.data-table--pagination.sc-ir-countries-table{padding:0.5rem 1rem;background:var(--wa-color-surface-default);border-top:1px solid var(--wa-color-neutral-90)}.sticky-column.sc-ir-countries-table{position:sticky !important;inset-inline-end:0;background-color:var(--wa-color-surface-default, white)}.sc-ir-countries-table-h{display:block;height:100%}`;

const searchableTableCss$2 = () => `.pressable.sc-ir-countries-table{transition:transform 160ms cubic-bezier(0.23, 1, 0.32, 1)}.pressable.sc-ir-countries-table:active{transform:scale(0.97)}@media (prefers-reduced-motion: reduce){.pressable.sc-ir-countries-table:active{transform:none}}.searchable-table__toolbar.sc-ir-countries-table{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:var(--wa-space-s);padding:var(--wa-space-m)}.searchable-table__search.sc-ir-countries-table{flex:1 1 12rem;min-width:0;max-width:350px}.searchable-table__search.sc-ir-countries-table::part(label),.searchable-table__search.sc-ir-countries-table [part~="label"]{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0}.searchable-table__sort.sc-ir-countries-table{border-radius:var(--wa-border-radius-s);display:flex;align-items:center;gap:0.5rem;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.searchable-table__sort.sc-ir-countries-table wa-icon.sc-ir-countries-table{font-size:0.75rem}.searchable-table__sort--idle.sc-ir-countries-table wa-icon.sc-ir-countries-table{opacity:0;transition:opacity 150ms ease}.sortable.sc-ir-countries-table:hover .searchable-table__sort--idle.sc-ir-countries-table wa-icon.sc-ir-countries-table,.searchable-table__sort--idle.sc-ir-countries-table:focus-visible wa-icon.sc-ir-countries-table{opacity:0.6}@media (hover: none){.searchable-table__sort--idle.sc-ir-countries-table wa-icon.sc-ir-countries-table{opacity:0.6}}.searchable-table__sort.sc-ir-countries-table:focus-visible{outline:var(--wa-focus-ring);outline-offset:var(--wa-focus-ring-offset)}.data-table.sc-ir-countries-table{margin-bottom:0;font-variant-numeric:tabular-nums}.table.data-table.sc-ir-countries-table thead.sc-ir-countries-table th.sc-ir-countries-table{color:var(--wa-color-text-quiet)}.table.data-table.sc-ir-countries-table .ir-table-row.sc-ir-countries-table td.sc-ir-countries-table{color:var(--wa-color-text-quiet)}.table.data-table.sc-ir-countries-table .ir-table-row.sc-ir-countries-table td.sc-ir-countries-table:first-child{color:var(--wa-color-text-normal);font-weight:var(--wa-font-weight-bold)}.searchable-table__empty-icon.sc-ir-countries-table{color:var(--wa-color-text-quiet)}.row-actions.sc-ir-countries-table{display:flex;justify-content:flex-end}.row-action.sc-ir-countries-table wa-icon.sc-ir-countries-table{color:var(--wa-color-text-quiet);font-size:1.2rem;transition:color 150ms ease}.row-action.sc-ir-countries-table:hover wa-icon.sc-ir-countries-table,.row-action.sc-ir-countries-table:focus-within wa-icon.sc-ir-countries-table{color:var(--wa-color-text-normal)}.row-action--danger.sc-ir-countries-table wa-icon.sc-ir-countries-table,.row-action--danger.sc-ir-countries-table:hover wa-icon.sc-ir-countries-table,.row-action--danger.sc-ir-countries-table:focus-within wa-icon.sc-ir-countries-table{color:var(--wa-color-danger-fill-loud)}.searchable-table--fill.sc-ir-countries-table{display:flex;flex-direction:column;height:100%}.searchable-table--fill.sc-ir-countries-table .table--container.sc-ir-countries-table{flex:1 1 0%;min-height:0;overflow-y:auto;scroll-padding-block-start:3rem}.searchable-table--fill.sc-ir-countries-table .data-table.sc-ir-countries-table{height:auto}.searchable-table--fill.sc-ir-countries-table .table.data-table.sc-ir-countries-table thead.sc-ir-countries-table th.sc-ir-countries-table{position:sticky;inset-block-start:0;z-index:3;border-bottom:0 !important;box-shadow:inset 0 -1px 0 var(--wa-color-neutral-border-normal)}`;

const tableCss$2 = () => `.sc-ir-countries-table-h{--ir-cell-padding:0.5rem 1rem}.table--container.sc-ir-countries-table{overflow-x:auto}.table--container.sc-ir-countries-table,.data-table.sc-ir-countries-table{height:100%}.ir-table-row.sc-ir-countries-table td.sc-ir-countries-table{padding:var(--ir-cell-padding) !important;text-align:start;z-index:2;background-color:var(--wa-color-surface-default);white-space:nowrap;color:var(--wa-color-text-normal);box-sizing:border-box;transition-duration:var(--wa-transition-fast)}.table.sc-ir-countries-table td.sc-ir-countries-table{border-top:0;border-bottom:1px solid var(--wa-color-neutral-border-quiet, #abaeb9);transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.table.sc-ir-countries-table tbody.sc-ir-countries-table tr.sc-ir-countries-table:last-child>td.sc-ir-countries-table{border-bottom:0 !important}.cell--align-start.sc-ir-countries-table{text-align:start !important}.cell--align-center.sc-ir-countries-table{text-align:center !important}.cell--align-end.sc-ir-countries-table{text-align:end !important}.table.sc-ir-countries-table thead.sc-ir-countries-table th.sc-ir-countries-table{border:none !important;background:color-mix(in oklab, var(--wa-color-neutral-fill-quiet, #f1f2f3) 60%, transparent);color:var(--wa-color-neutral-on-quiet);padding:0.5rem 1rem !important;text-align:start}.data-table.sc-ir-countries-table thead.sc-ir-countries-table th.sc-ir-countries-table{box-sizing:border-box;background:var(--wa-color-surface-default) !important;padding-top:0.5rem !important;padding-bottom:0.5rem !important;border-bottom:var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-neutral-border-normal) !important;color:var(--wa-color-text-normal)}.empty-row.sc-ir-countries-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.sortable.sc-ir-countries-table,.ir-table-row.sc-ir-countries-table{transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.sortable.sc-ir-countries-table{text-transform:capitalize;cursor:pointer}.table.sc-ir-countries-table thead.sc-ir-countries-table th.sortable.sc-ir-countries-table{transition-property:background, border, box-shadow, color;transition-duration:var(--wa-transition-fast);transition-timing-function:var(--wa-transition-easing)}.table.sc-ir-countries-table thead.sc-ir-countries-table th.sortable.sc-ir-countries-table:hover{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.table.sc-ir-countries-table thead.sc-ir-countries-table th.sortable.sc-ir-countries-table:active{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.sortable.sc-ir-countries-table:active{color:#212529;background-color:#e2e8f0;border-color:#d3d9df}.sortable.sc-ir-countries-table svg.sc-ir-countries-table{color:var(--wa-color-brand-fill-loud)}.ir-table-row.sc-ir-countries-table:hover td.sc-ir-countries-table{background:var(--wa-color-neutral-fill-quiet, #f1f2f3) !important}.--clickable.ir-table-row.sc-ir-countries-table:hover td.sc-ir-countries-table{background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.--clickable.ir-table-row.sc-ir-countries-table:active td.sc-ir-countries-table{background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.selected.sc-ir-countries-table td.sc-ir-countries-table{background:var(--wa-color-brand-fill-quiet) !important;border-color:var(--wa-color-neutral-border-quiet) !important;color:var(--gray-dark) !important;transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.selected.ir-table-row.sc-ir-countries-table:hover td.sc-ir-countries-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-hover)) !important}.selected.ir-table-row.sc-ir-countries-table:active td.sc-ir-countries-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-active)) !important}.data-table.sc-ir-countries-table .empty-row.sc-ir-countries-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.data-table--pagination.sc-ir-countries-table{padding:0.5rem 1rem;background:var(--wa-color-surface-default);border-top:1px solid var(--wa-color-neutral-90)}.sticky-column.sc-ir-countries-table{position:sticky !important;inset-inline-end:0;background-color:var(--wa-color-surface-default, white)}`;

/** Option for a country without a level 2 naming. */
const NO_NAMING = 'none';
const IrCountriesTable = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.editCountry = index.createEvent(this, "editCountry", 7);
        this.countryChange = index.createEvent(this, "countryChange", 7);
    }
    countries = [];
    /** The lists the offset, currency and naming columns pick from. */
    setup;
    view = INITIAL_TABLE_VIEW;
    editCountry;
    countryChange;
    columnHelper = useTable.createColumnHelper();
    textColumn(field, header) {
        return this.columnHelper.accessor(field, {
            header,
            cell: info => (index.h("ir-editable-cell", { label: header, value: info.getValue(), editor: inputEditor({ inputmode: field === 'phone_prefix' ? 'tel' : 'text' }), validate: text => CountrySchema.shape[field].safeParse(text).success, onCellCommit: e => this.countryChange.emit({ id: info.row.original.id, changes: { [field]: e.detail } }) }, field === 'phone_prefix' ? index.h("bdi", { dir: "ltr" }, info.getValue()) : info.getValue())),
        });
    }
    renderSelectCell(country, label, text, value, options, toChanges) {
        return (index.h("ir-editable-cell", { label: label, value: value, editor: selectEditor({ options }), onCellCommit: e => this.countryChange.emit({ id: country.id, changes: toChanges(e.detail) }) }, text));
    }
    /** Built on render so the headers follow a language switch. */
    get columns() {
        const { currencies, levelTwoNamings, gmtOffsets } = this.setup;
        const offsetLabel = t.t('Lcz_GmtOffset', { fallback: 'GMT offset' });
        const currencyLabel = t.t('Lcz_BaseCurrency', { fallback: 'Base currency' });
        const namingLabel = t.t('Lcz_LevelTwoNaming', { fallback: 'Level 2 naming' });
        const noNamingLabel = t.t('Lcz_None', { fallback: 'None' });
        const offsetOptions = getOffsetOptions(gmtOffsets);
        const currencyOptions = currencies.map(currency => ({ value: currency.id.toString(), label: currency.code }));
        const namingOptions = [{ value: NO_NAMING, label: noNamingLabel }, ...levelTwoNamings.map(naming => ({ value: naming.code, label: naming.description }))];
        return [
            this.textColumn('ref', t.t('Lcz_Reference', { fallback: 'Reference' })),
            this.textColumn('english_name', t.t('Lcz_EnglishName', { fallback: 'English name' })),
            this.textColumn('abbreviation', t.t('Lcz_Abbreviation', { fallback: 'Abbreviation' })),
            this.columnHelper.accessor(country => formatGmtOffset(country.gmt_offset), {
                id: 'gmt_offset',
                header: offsetLabel,
                sortingFn: sortByNumber(country => country.gmt_offset),
                cell: ({ row, getValue }) => this.renderSelectCell(row.original, offsetLabel, getValue(), row.original.gmt_offset.toString(), offsetOptions, value => ({ gmt_offset: Number(value) })),
            }),
            this.columnHelper.accessor(country => country.currency.code, {
                id: 'currency',
                header: currencyLabel,
                cell: ({ row, getValue }) => this.renderSelectCell(row.original, currencyLabel, getValue(), row.original.currency.id.toString(), currencyOptions, value => ({
                    currency: currencies.find(currency => currency.id.toString() === value),
                })),
            }),
            this.textColumn('phone_prefix', t.t('Lcz_DialCode', { fallback: 'Dial code' })),
            this.columnHelper.accessor(country => country.level_two_naming?.description ?? noNamingLabel, {
                id: 'level_two_naming',
                header: namingLabel,
                cell: ({ row, getValue }) => this.renderSelectCell(row.original, namingLabel, getValue(), row.original.level_two_naming?.code ?? NO_NAMING, namingOptions, value => ({
                    level_two_naming: levelTwoNamings.find(naming => naming.code === value) ?? null,
                })),
            }),
            this.columnHelper.display({
                id: ACTIONS_COLUMN,
                header: '',
                cell: info => (index.h("div", { class: "row-actions" }, index.h(RowAction, { icon: "edit", label: t.t('Lcz_EditFieldAriaLabel', { fallback: 'Edit %1', params: [info.row.original.english_name] }), onAction: () => this.editCountry.emit(info.row.original) }))),
            }),
        ];
    }
    render() {
        return (index.h(index.Host, { key: '783da825f87fabf3d4a42f1f5eb9bf1a070456c6' }, index.h(SearchableTable, { key: '25235ddf6aa04d0efc7d0b878227605dd9fd8868', fill: true, rows: this.countries, columns: this.columns, view: this.view, onViewChange: view => (this.view = view), searchLabel: t.t('Lcz_SearchCountries', { fallback: 'Search countries' }), recordLabel: t.t('Lcz_CountriesRecordLabel', { fallback: 'countries' }) })));
    }
};
IrCountriesTable.style = irCountriesTableCss() + (searchableTableCss$2() + tableCss$2());

const irCountryCitiesTableCss = () => `.sc-ir-country-cities-table-h{display:block}`;

const searchableTableCss$1 = () => `.pressable.sc-ir-country-cities-table{transition:transform 160ms cubic-bezier(0.23, 1, 0.32, 1)}.pressable.sc-ir-country-cities-table:active{transform:scale(0.97)}@media (prefers-reduced-motion: reduce){.pressable.sc-ir-country-cities-table:active{transform:none}}.searchable-table__toolbar.sc-ir-country-cities-table{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:var(--wa-space-s);padding:var(--wa-space-m)}.searchable-table__search.sc-ir-country-cities-table{flex:1 1 12rem;min-width:0;max-width:350px}.searchable-table__search.sc-ir-country-cities-table::part(label),.searchable-table__search.sc-ir-country-cities-table [part~="label"]{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0}.searchable-table__sort.sc-ir-country-cities-table{border-radius:var(--wa-border-radius-s);display:flex;align-items:center;gap:0.5rem;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.searchable-table__sort.sc-ir-country-cities-table wa-icon.sc-ir-country-cities-table{font-size:0.75rem}.searchable-table__sort--idle.sc-ir-country-cities-table wa-icon.sc-ir-country-cities-table{opacity:0;transition:opacity 150ms ease}.sortable.sc-ir-country-cities-table:hover .searchable-table__sort--idle.sc-ir-country-cities-table wa-icon.sc-ir-country-cities-table,.searchable-table__sort--idle.sc-ir-country-cities-table:focus-visible wa-icon.sc-ir-country-cities-table{opacity:0.6}@media (hover: none){.searchable-table__sort--idle.sc-ir-country-cities-table wa-icon.sc-ir-country-cities-table{opacity:0.6}}.searchable-table__sort.sc-ir-country-cities-table:focus-visible{outline:var(--wa-focus-ring);outline-offset:var(--wa-focus-ring-offset)}.data-table.sc-ir-country-cities-table{margin-bottom:0;font-variant-numeric:tabular-nums}.table.data-table.sc-ir-country-cities-table thead.sc-ir-country-cities-table th.sc-ir-country-cities-table{color:var(--wa-color-text-quiet)}.table.data-table.sc-ir-country-cities-table .ir-table-row.sc-ir-country-cities-table td.sc-ir-country-cities-table{color:var(--wa-color-text-quiet)}.table.data-table.sc-ir-country-cities-table .ir-table-row.sc-ir-country-cities-table td.sc-ir-country-cities-table:first-child{color:var(--wa-color-text-normal);font-weight:var(--wa-font-weight-bold)}.searchable-table__empty-icon.sc-ir-country-cities-table{color:var(--wa-color-text-quiet)}.row-actions.sc-ir-country-cities-table{display:flex;justify-content:flex-end}.row-action.sc-ir-country-cities-table wa-icon.sc-ir-country-cities-table{color:var(--wa-color-text-quiet);font-size:1.2rem;transition:color 150ms ease}.row-action.sc-ir-country-cities-table:hover wa-icon.sc-ir-country-cities-table,.row-action.sc-ir-country-cities-table:focus-within wa-icon.sc-ir-country-cities-table{color:var(--wa-color-text-normal)}.row-action--danger.sc-ir-country-cities-table wa-icon.sc-ir-country-cities-table,.row-action--danger.sc-ir-country-cities-table:hover wa-icon.sc-ir-country-cities-table,.row-action--danger.sc-ir-country-cities-table:focus-within wa-icon.sc-ir-country-cities-table{color:var(--wa-color-danger-fill-loud)}.searchable-table--fill.sc-ir-country-cities-table{display:flex;flex-direction:column;height:100%}.searchable-table--fill.sc-ir-country-cities-table .table--container.sc-ir-country-cities-table{flex:1 1 0%;min-height:0;overflow-y:auto;scroll-padding-block-start:3rem}.searchable-table--fill.sc-ir-country-cities-table .data-table.sc-ir-country-cities-table{height:auto}.searchable-table--fill.sc-ir-country-cities-table .table.data-table.sc-ir-country-cities-table thead.sc-ir-country-cities-table th.sc-ir-country-cities-table{position:sticky;inset-block-start:0;z-index:3;border-bottom:0 !important;box-shadow:inset 0 -1px 0 var(--wa-color-neutral-border-normal)}`;

const tableCss$1 = () => `.sc-ir-country-cities-table-h{--ir-cell-padding:0.5rem 1rem}.table--container.sc-ir-country-cities-table{overflow-x:auto}.table--container.sc-ir-country-cities-table,.data-table.sc-ir-country-cities-table{height:100%}.ir-table-row.sc-ir-country-cities-table td.sc-ir-country-cities-table{padding:var(--ir-cell-padding) !important;text-align:start;z-index:2;background-color:var(--wa-color-surface-default);white-space:nowrap;color:var(--wa-color-text-normal);box-sizing:border-box;transition-duration:var(--wa-transition-fast)}.table.sc-ir-country-cities-table td.sc-ir-country-cities-table{border-top:0;border-bottom:1px solid var(--wa-color-neutral-border-quiet, #abaeb9);transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.table.sc-ir-country-cities-table tbody.sc-ir-country-cities-table tr.sc-ir-country-cities-table:last-child>td.sc-ir-country-cities-table{border-bottom:0 !important}.cell--align-start.sc-ir-country-cities-table{text-align:start !important}.cell--align-center.sc-ir-country-cities-table{text-align:center !important}.cell--align-end.sc-ir-country-cities-table{text-align:end !important}.table.sc-ir-country-cities-table thead.sc-ir-country-cities-table th.sc-ir-country-cities-table{border:none !important;background:color-mix(in oklab, var(--wa-color-neutral-fill-quiet, #f1f2f3) 60%, transparent);color:var(--wa-color-neutral-on-quiet);padding:0.5rem 1rem !important;text-align:start}.data-table.sc-ir-country-cities-table thead.sc-ir-country-cities-table th.sc-ir-country-cities-table{box-sizing:border-box;background:var(--wa-color-surface-default) !important;padding-top:0.5rem !important;padding-bottom:0.5rem !important;border-bottom:var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-neutral-border-normal) !important;color:var(--wa-color-text-normal)}.empty-row.sc-ir-country-cities-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.sortable.sc-ir-country-cities-table,.ir-table-row.sc-ir-country-cities-table{transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.sortable.sc-ir-country-cities-table{text-transform:capitalize;cursor:pointer}.table.sc-ir-country-cities-table thead.sc-ir-country-cities-table th.sortable.sc-ir-country-cities-table{transition-property:background, border, box-shadow, color;transition-duration:var(--wa-transition-fast);transition-timing-function:var(--wa-transition-easing)}.table.sc-ir-country-cities-table thead.sc-ir-country-cities-table th.sortable.sc-ir-country-cities-table:hover{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.table.sc-ir-country-cities-table thead.sc-ir-country-cities-table th.sortable.sc-ir-country-cities-table:active{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.sortable.sc-ir-country-cities-table:active{color:#212529;background-color:#e2e8f0;border-color:#d3d9df}.sortable.sc-ir-country-cities-table svg.sc-ir-country-cities-table{color:var(--wa-color-brand-fill-loud)}.ir-table-row.sc-ir-country-cities-table:hover td.sc-ir-country-cities-table{background:var(--wa-color-neutral-fill-quiet, #f1f2f3) !important}.--clickable.ir-table-row.sc-ir-country-cities-table:hover td.sc-ir-country-cities-table{background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.--clickable.ir-table-row.sc-ir-country-cities-table:active td.sc-ir-country-cities-table{background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.selected.sc-ir-country-cities-table td.sc-ir-country-cities-table{background:var(--wa-color-brand-fill-quiet) !important;border-color:var(--wa-color-neutral-border-quiet) !important;color:var(--gray-dark) !important;transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.selected.ir-table-row.sc-ir-country-cities-table:hover td.sc-ir-country-cities-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-hover)) !important}.selected.ir-table-row.sc-ir-country-cities-table:active td.sc-ir-country-cities-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-active)) !important}.data-table.sc-ir-country-cities-table .empty-row.sc-ir-country-cities-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.data-table--pagination.sc-ir-country-cities-table{padding:0.5rem 1rem;background:var(--wa-color-surface-default);border-top:1px solid var(--wa-color-neutral-90)}.sticky-column.sc-ir-country-cities-table{position:sticky !important;inset-inline-end:0;background-color:var(--wa-color-surface-default, white)}`;

const IrCountryCitiesTable = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.createCity = index.createEvent(this, "createCity", 7);
        this.editCity = index.createEvent(this, "editCity", 7);
        this.removeCity = index.createEvent(this, "removeCity", 7);
        this.cityChange = index.createEvent(this, "cityChange", 7);
    }
    cities = [];
    /** Shown for the cities that follow their country's offset. */
    countryGmtOffset;
    /** The offsets a city can have of its own. */
    gmtOffsets = [];
    view = INITIAL_TABLE_VIEW;
    createCity;
    editCity;
    removeCity;
    /** A city edited in the table itself, with the change applied. */
    cityChange;
    columnHelper = useTable.createColumnHelper();
    /** The city's own offset, else its country's. Undefined while the country has none yet. */
    getOffset = (city) => city.gmt_offset ?? this.countryGmtOffset ?? undefined;
    renderNameCell(city, label) {
        return (index.h("ir-editable-cell", { label: label, value: city.name, validate: text => CitySchema.shape.name.safeParse(text).success, onCellCommit: e => this.cityChange.emit({ ...city, name: e.detail }) }, city.name));
    }
    renderPermalinkCell(city, label) {
        return (index.h("ir-editable-cell", { label: label, value: city.permalink, editor: inputEditor({ mask: 'permalink' }), validate: text => CitySchema.shape.permalink.safeParse(masks.toPermalink(text)).success,
            // Enter commits before the mask has tidied the text.
            onCellCommit: e => this.cityChange.emit({ ...city, permalink: masks.toPermalink(e.detail) }) }, city.permalink));
    }
    renderCoordinateCell(city, field, label) {
        return (index.h("ir-editable-cell", { label: label, value: city[field]?.toString() ?? '', editor: inputEditor({ inputmode: 'decimal' }), validate: text => parseCoordinateCell(field, text) !== null, onCellCommit: e => this.cityChange.emit({ ...city, ...parseCoordinateCell(field, e.detail) }) }, city[field]));
    }
    /** Built on render so the headers follow a language switch. */
    get columns() {
        const labels = {
            name: t.t('Lcz_Name', { fallback: 'Name' }),
            gmt_offset: t.t('Lcz_GmtOffset', { fallback: 'GMT offset' }),
            latitude: t.t('Lcz_Latitude', { fallback: 'Latitude' }),
            longitude: t.t('Lcz_Longitude', { fallback: 'Longitude' }),
            permalink: t.t('Lcz_Permalink', { fallback: 'Permalink' }),
        };
        const offsetOptions = getCityOffsetOptions(this.countryGmtOffset, this.gmtOffsets);
        return [
            this.columnHelper.accessor('name', { header: labels.name, cell: info => this.renderNameCell(info.row.original, labels.name) }),
            this.columnHelper.accessor(city => {
                const offset = this.getOffset(city);
                return offset === undefined ? undefined : formatGmtOffset(offset);
            }, {
                id: 'gmt_offset',
                header: labels.gmt_offset,
                sortingFn: sortByNumber(this.getOffset),
                cell: info => {
                    const city = info.row.original;
                    return (index.h("ir-editable-cell", { label: labels.gmt_offset, value: city.gmt_offset?.toString() ?? COUNTRY_DEFAULT_OFFSET, editor: selectEditor({ options: offsetOptions }), onCellCommit: e => this.cityChange.emit({ ...city, gmt_offset: e.detail === COUNTRY_DEFAULT_OFFSET ? null : Number(e.detail) }) }, info.getValue()));
                },
            }),
            this.columnHelper.accessor('latitude', {
                header: labels.latitude,
                sortingFn: sortByNumber(city => city.latitude),
                cell: info => this.renderCoordinateCell(info.row.original, 'latitude', labels.latitude),
            }),
            this.columnHelper.accessor('longitude', {
                header: labels.longitude,
                sortingFn: sortByNumber(city => city.longitude),
                cell: info => this.renderCoordinateCell(info.row.original, 'longitude', labels.longitude),
            }),
            this.columnHelper.accessor('permalink', { header: labels.permalink, cell: info => this.renderPermalinkCell(info.row.original, labels.permalink) }),
            this.columnHelper.accessor(city => city.pois.length, {
                id: 'pois',
                header: t.t('Lcz_PointsOfInterest', { fallback: 'POI' }),
                sortingFn: sortByNumber(city => city.pois.length),
                // A count is not something to search for: "1" would match nearly every city.
                enableGlobalFilter: false,
            }),
            this.columnHelper.display({
                id: ACTIONS_COLUMN,
                header: '',
                cell: info => {
                    const city = info.row.original;
                    return (index.h("div", { class: "row-actions" }, index.h(MapAction, { place: city }), index.h(RowAction, { icon: "edit", label: t.t('Lcz_EditFieldAriaLabel', { fallback: 'Edit %1', params: [city.name] }), onAction: () => this.editCity.emit(city) }), index.h(RowAction, { icon: "trash-can", label: t.t('Lcz_RemoveFile', { fallback: 'Remove %1', params: [city.name] }), onAction: () => this.removeCity.emit(city) })));
                },
            }),
        ];
    }
    render() {
        return (index.h(index.Host, { key: '3380be0afad9025abde091e8d81c26b64e739d39' }, index.h(SearchableTable, { key: 'ad5e553e94d754c2e5e67829b3becaef992f2e39', rows: this.cities, columns: this.columns, view: this.view, onViewChange: view => (this.view = view), searchLabel: t.t('Lcz_SearchCities', { fallback: 'Search cities' }), recordLabel: t.t('Lcz_CitiesRecordLabel', { fallback: 'cities' }), emptyIcon: "city", action: index.h(AddAction, { label: t.t('Lcz_NewCity', { fallback: 'New city' }), onAction: () => this.createCity.emit() }), emptyMessage: t.t('Lcz_NoCitiesYet', { fallback: 'No cities yet' }) })));
    }
};
IrCountryCitiesTable.style = irCountryCitiesTableCss() + (searchableTableCss$1() + tableCss$1());

const irCountryEditorDrawerCss = () => `wa-select.sc-ir-country-editor-drawer::part(listbox),wa-select.sc-ir-country-editor-drawer [part~="listbox"]{box-sizing:border-box;width:max-content;min-width:100%;max-width:20rem;max-height:min(300px, var(--auto-size-available-height, 300px))}wa-option.sc-ir-country-editor-drawer,wa-option.sc-ir-country-editor-drawer::part(label),wa-option.sc-ir-country-editor-drawer [part~="label"]{white-space:normal}.editor.sc-ir-country-editor-drawer{display:grid;gap:var(--wa-space-2xl)}.editor__card.sc-ir-country-editor-drawer{--spacing:0}.editor__card.sc-ir-country-editor-drawer::part(header),.editor__card.sc-ir-country-editor-drawer [part~="header"]{padding:var(--wa-space-m)}.editor__lists.sc-ir-country-editor-drawer{min-inline-size:0}@media (min-width: 1280px){.editor--split.sc-ir-country-editor-drawer{grid-template-columns:clamp(24rem, 29vw, 30rem) minmax(0, 1fr);gap:var(--wa-space-3xl)}.editor--split.sc-ir-country-editor-drawer .editor__details.sc-ir-country-editor-drawer{position:sticky;inset-block-start:0;align-self:start;padding-block-start:var(--wa-space-m)}}.editor__heading.sc-ir-country-editor-drawer{display:flex;align-items:center;gap:var(--wa-space-xs);margin:0;color:var(--wa-color-text-normal);font-family:inherit;font-size:var(--wa-font-size-m);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed)}.editor__count.sc-ir-country-editor-drawer{font-size:var(--wa-font-size-xs);font-variant-numeric:tabular-nums}.editor__form.sc-ir-country-editor-drawer{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:var(--wa-space-m)}.editor__form.sc-ir-country-editor-drawer>.editor__heading.sc-ir-country-editor-drawer{grid-column:1 / -1}.editor__field--wide.sc-ir-country-editor-drawer{grid-column:span 2}@media (min-width: 1000px) and (max-width: 1279.98px){.editor__form.sc-ir-country-editor-drawer{grid-template-columns:repeat(4, minmax(0, 1fr))}}.editor__footer.sc-ir-country-editor-drawer{display:flex;justify-content:flex-end;gap:var(--wa-space-s);inline-size:100%}.sc-ir-country-editor-drawer-h{display:block}@media (max-width: 1279.98px){.editor.sc-ir-country-editor-drawer{gap:var(--wa-space-m)}}@media (min-width: 1280px){.editor--split.sc-ir-country-editor-drawer{grid-template-columns:clamp(20rem, 24vw, 26rem) minmax(0, 1fr)}}.country-editor__tabs.sc-ir-country-editor-drawer wa-tab-panel.sc-ir-country-editor-drawer{--padding:0}.country-editor__tabs.sc-ir-country-editor-drawer wa-tab.sc-ir-country-editor-drawer::part(base),.country-editor__tabs.sc-ir-country-editor-drawer wa-tab.sc-ir-country-editor-drawer [part~="base"]{gap:var(--wa-space-xs);padding:var(--wa-space-m)}`;

/** `null` marks a picker nobody has answered yet; `CountrySchema` rejects it on save. */
const createBlankCountry = () => ({
    id: -1,
    ref: '',
    english_name: '',
    abbreviation: '',
    gmt_offset: null,
    currency: null,
    phone_prefix: '',
    level_two_naming: null,
    cities: [],
    marketplaces: [],
});
const createBlankCity = (id) => ({ id, name: '', gmt_offset: null, latitude: null, longitude: null, permalink: '', pois: [] });
/** Marks the first tab and its panel. Left to the tab group, it sometimes selects none while the drawer slides in. */
const SELECTED = { active: true };
const IrCountryEditorDrawer = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.countrySaved = index.createEvent(this, "countrySaved", 7);
        this.countryEditorClose = index.createEvent(this, "countryEditorClose", 7);
    }
    get el() { return index.getElement(this); }
    open = false;
    /** The country to edit. Leave empty to create one. */
    country = null;
    setup;
    /** Every saved country, to show which ones share a marketplace. */
    countries = [];
    draft = createBlankCountry();
    isSaving = false;
    /** The city open in the city drawer. */
    editedCity = null;
    isLinkingMarketplace = false;
    /** The removal waiting for the user's confirmation. */
    removal = null;
    /** The country as saved, or null when it has to be read again: see `CountriesService.saveCountry`. */
    countrySaved;
    countryEditorClose;
    countriesService = new CountriesService();
    formId = `country-form__id-${v4.v4()}`;
    // Props arrive one at a time, so `open` can change before `country`: watch both.
    resetDraft() {
        if (this.open)
            this.draft = this.country ? structuredClone(this.country) : createBlankCountry();
    }
    isLinked(marketplace) {
        return this.draft.marketplaces.some(linked => linked.id === marketplace.id);
    }
    linkMarketplace(name) {
        const known = [...this.setup.marketplaces, ...this.draft.marketplaces];
        const marketplace = known.find(existing => existing.name.toLowerCase() === name.toLowerCase()) ?? { id: nextDraftId(this.draft.marketplaces), name };
        // One that is already linked may have been renamed in the draft: linking it again must not undo that.
        if (!this.isLinked(marketplace))
            this.updateDraft({ marketplaces: [...this.draft.marketplaces, marketplace] });
        this.isLinkingMarketplace = false;
    }
    /** The draft's marketplaces with every country linked to them, the draft included. */
    get linkedMarketplaces() {
        const others = this.countries.filter(country => country.id !== this.draft.id);
        return this.draft.marketplaces.map(marketplace => ({
            ...marketplace,
            countryNames: [this.draft, ...others.filter(country => country.marketplaces.some(linked => linked.id === marketplace.id))]
                .map(country => country.english_name)
                .filter(Boolean)
                .sort((a, b) => a.localeCompare(b)),
        }));
    }
    updateDraft(changes) {
        this.draft = { ...this.draft, ...changes };
    }
    askToRemoveCity(city) {
        this.removal = {
            message: city.pois.length > 0
                ? t.t('Lcz_AreYouSureDeleteCityWithPois', { fallback: 'Are you sure you want to delete %1? Its POIs will be deleted too.', params: [city.name] })
                : t.t('Lcz_AreYouSureDeleteNamed', { fallback: 'Are you sure you want to delete %1?', params: [city.name] }),
            confirmLabel: t.t('Lcz_Delete', { fallback: 'Delete' }),
            apply: () => this.updateDraft({ cities: removeById(this.draft.cities, city.id) }),
        };
    }
    askToUnlinkMarketplace(marketplace) {
        this.removal = {
            message: t.t('Lcz_AreYouSureUnlinkMarketplace', { fallback: 'Are you sure you want to unlink %1 from this country?', params: [marketplace.name] }),
            confirmLabel: t.t('Lcz_Unlink', { fallback: 'Unlink' }),
            apply: () => this.updateDraft({ marketplaces: removeById(this.draft.marketplaces, marketplace.id) }),
        };
    }
    async save() {
        if (returnToRefusedEdit(this.el))
            return;
        const result = CountrySchema.safeParse(this.draft);
        if (!result.success)
            return;
        try {
            this.isSaving = true;
            const saved = await this.countriesService.saveCountry(result.data);
            this.countrySaved.emit(saved);
            utils.showToast({ type: 'success', description: '', title: t.t('Lcz_SavedSuccessfully', { fallback: 'Saved Successfully' }) });
            this.countryEditorClose.emit();
        }
        catch (error) {
            // `ir-interceptor` has told the user why.
            console.error(error);
        }
        finally {
            this.isSaving = false;
        }
    }
    render() {
        return (index.h(index.Host, { key: 'b51c2d3a7e0c134899e7020b3ab929b17bfcc7ac', "data-testid": "country-editor-drawer" }, index.h("ir-drawer", { key: '8a45be7fa3d1842f22ac944da82af090f392d804', style: { '--ir-drawer-width': '96rem' }, label: this.country ? t.t('Lcz_EditFieldAriaLabel', { fallback: 'Edit %1', params: [this.country.english_name] }) : t.t('Lcz_NewCountry', { fallback: 'New country' }), open: this.open, onDrawerHide: e => {
                e.stopPropagation();
                this.countryEditorClose.emit();
            } }, this.open && (index.h("div", { key: '33682ba84df0d686b09561052cceaf011f9a4746', class: "editor editor--split" }, index.h("section", { key: 'dc3007e7ced26d9c0d14024a82c20d4d3f863d84', class: "editor__details", "aria-label": t.t('Lcz_General', { fallback: 'General' }) }, index.h("wa-card", { key: 'eceec46e5bf6a667bc69c30e4f6de54f2a0c4437', appearance: "plain", class: "editor__card" }, index.h("ir-country-editor-form", { key: '909278684bd4423d0e5ffcb06b5788de81801fd7', formId: this.formId, country: this.draft, setup: this.setup, onCountryFieldChange: e => this.updateDraft(e.detail), onCountryFormSubmit: () => this.save() }))), index.h("div", { key: '9a253c995e05add34338c0768b7a3a3f4fd0390a', class: "editor__lists" }, index.h("wa-card", { key: 'e734b6465725a293df25c932793c7e8b238cd836', appearance: "plain", class: "editor__card" }, index.h("wa-tab-group", { key: 'e6a5864c56a7fe7624bfae47fd971e6e9ae8c042', class: "country-editor__tabs" }, index.h("wa-tab", { key: '64cdf47c80e701fc5c2d3aa4c7f2156f6c6e40d1', panel: "cities", ...SELECTED }, t.t('Lcz_Cities', { fallback: 'Cities' }), index.h(CountBadge, { key: '79c3044a435366a6bf2b0b394ff081c25d7506a3', count: this.draft.cities.length })), index.h("wa-tab", { key: '30c332dbfb98ced5607c597782ea389f5c9de316', panel: "marketplaces" }, t.t('Lcz_Marketplaces', { fallback: 'Marketplaces' }), index.h(CountBadge, { key: '1d7f0d612c39399b38ecaab7c10bdcf8e5e0d599', count: this.draft.marketplaces.length })), index.h("wa-tab-panel", { key: 'c368ebd731f386f391ee2b08be0af58e45d70a5f', name: "cities", ...SELECTED }, index.h("ir-country-cities-table", { key: 'b59fe67954441897192ea2177dcdbb3b5afbe559', cities: this.draft.cities, countryGmtOffset: this.draft.gmt_offset, gmtOffsets: this.setup.gmtOffsets, onCreateCity: () => (this.editedCity = createBlankCity(nextDraftId(this.draft.cities))), onEditCity: e => (this.editedCity = e.detail), onCityChange: e => this.updateDraft({ cities: upsertById(this.draft.cities, e.detail) }), onRemoveCity: e => this.askToRemoveCity(e.detail) })), index.h("wa-tab-panel", { key: '67a65fa67e43e0b011406f770c68dbcf230ed546', name: "marketplaces" }, index.h("ir-country-marketplaces-table", { key: 'dc78fe47da090fc7617d36b3b508dfd147bb6a60', marketplaces: this.linkedMarketplaces, savedMarketplaces: this.setup.marketplaces, onMarketplaceChange: e => this.updateDraft({ marketplaces: upsertById(this.draft.marketplaces, e.detail) }), onLinkMarketplace: () => (this.isLinkingMarketplace = true), onUnlinkMarketplace: e => this.askToUnlinkMarketplace(e.detail) }))))))), index.h("div", { key: '3dfc164aae94db44c1713f81d4aa02ace462518f', slot: "footer", class: "editor__footer" }, index.h("ir-custom-button", { key: 'c4f3533b81d8ab2f0b1419248b727ff8f2d4f531', size: "m", "data-drawer": "close", appearance: "filled", variant: "neutral" }, t.t('Lcz_Cancel', { fallback: 'Cancel' })), index.h("ir-custom-button", { key: 'c3fe7798af96c90b72b07c33161f73ef167bec68', size: "m", type: "submit", form: this.formId, loading: this.isSaving, appearance: "accent", variant: "brand" }, t.t('Lcz_Save', { fallback: 'Save' })))), index.h("ir-city-editor-drawer", { key: '829b8b32d8b71a68d49f30189aa176fa1493fcc5', city: this.editedCity, isNew: !this.draft.cities.some(city => city.id === this.editedCity?.id), countryGmtOffset: this.draft.gmt_offset, gmtOffsets: this.setup.gmtOffsets, onCityDone: e => {
                this.updateDraft({ cities: upsertById(this.draft.cities, e.detail) });
                this.editedCity = null;
            }, onCityEditorClose: () => (this.editedCity = null) }), index.h("ir-marketplace-link-dialog", { key: '5e7137f1095a44acc26a8a38814b95be93f94841', open: this.isLinkingMarketplace, available: this.setup.marketplaces.filter(marketplace => !this.isLinked(marketplace)), onMarketplaceChosen: e => this.linkMarketplace(e.detail), onMarketplaceDialogClose: () => (this.isLinkingMarketplace = false) }), index.h("ir-removal-dialog", { key: '10ab3ee29f64c0a6033a4502338d8118209a9041', removal: this.removal, onRemovalDialogClose: () => (this.removal = null) })));
    }
    static get watchers() { return {
        "open": [{
                "resetDraft": 0
            }],
        "country": [{
                "resetDraft": 0
            }]
    }; }
};
IrCountryEditorDrawer.style = irCountryEditorDrawerCss();

const irCountryEditorFormCss = () => `wa-select.sc-ir-country-editor-form::part(listbox),wa-select.sc-ir-country-editor-form [part~="listbox"]{box-sizing:border-box;width:max-content;min-width:100%;max-width:20rem;max-height:min(300px, var(--auto-size-available-height, 300px))}wa-option.sc-ir-country-editor-form,wa-option.sc-ir-country-editor-form::part(label),wa-option.sc-ir-country-editor-form [part~="label"]{white-space:normal}.editor.sc-ir-country-editor-form{display:grid;gap:var(--wa-space-2xl)}.editor__card.sc-ir-country-editor-form{--spacing:0}.editor__card.sc-ir-country-editor-form::part(header),.editor__card.sc-ir-country-editor-form [part~="header"]{padding:var(--wa-space-m)}.editor__lists.sc-ir-country-editor-form{min-inline-size:0}@media (min-width: 1280px){.editor--split.sc-ir-country-editor-form{grid-template-columns:clamp(24rem, 29vw, 30rem) minmax(0, 1fr);gap:var(--wa-space-3xl)}.editor--split.sc-ir-country-editor-form .editor__details.sc-ir-country-editor-form{position:sticky;inset-block-start:0;align-self:start;padding-block-start:var(--wa-space-m)}}.editor__heading.sc-ir-country-editor-form{display:flex;align-items:center;gap:var(--wa-space-xs);margin:0;color:var(--wa-color-text-normal);font-family:inherit;font-size:var(--wa-font-size-m);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed)}.editor__count.sc-ir-country-editor-form{font-size:var(--wa-font-size-xs);font-variant-numeric:tabular-nums}.editor__form.sc-ir-country-editor-form{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:var(--wa-space-m)}.editor__form.sc-ir-country-editor-form>.editor__heading.sc-ir-country-editor-form{grid-column:1 / -1}.editor__field--wide.sc-ir-country-editor-form{grid-column:span 2}@media (min-width: 1000px) and (max-width: 1279.98px){.editor__form.sc-ir-country-editor-form{grid-template-columns:repeat(4, minmax(0, 1fr))}}.editor__footer.sc-ir-country-editor-form{display:flex;justify-content:flex-end;gap:var(--wa-space-s);inline-size:100%}.sc-ir-country-editor-form-h{display:block}@media (max-width: 1279.98px){.editor__heading.sc-ir-country-editor-form{display:none}}@media (min-width: 640px) and (max-width: 1279.98px){.editor__form.sc-ir-country-editor-form{grid-template-columns:repeat(4, minmax(0, 1fr))}}@media (min-width: 1000px) and (max-width: 1279.98px){.editor__form.sc-ir-country-editor-form{grid-template-columns:minmax(0, 1fr) minmax(0, 1.6fr) repeat(4, minmax(0, 1fr)) minmax(0, 1.4fr);gap:var(--wa-space-s)}.editor__field--wide.sc-ir-country-editor-form{grid-column:auto}}.country-form__dial-code.sc-ir-country-editor-form::part(input),.country-form__dial-code.sc-ir-country-editor-form [part~="input"]{unicode-bidi:plaintext}.country-form__naming.sc-ir-country-editor-form::part(listbox),.country-form__naming.sc-ir-country-editor-form [part~="listbox"]{position:relative;inset-inline-start:100%;translate:-100% 0}.country-form__naming.sc-ir-country-editor-form:dir(rtl)::part(listbox),.country-form__naming.sc-ir-country-editor-form:dir(rtl) [part~="listbox"]{translate:100% 0}`;

const TEXT_EVENTS = 'text-change input input-change';
const IrCountryEditorForm = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.countryFieldChange = index.createEvent(this, "countryFieldChange", 7);
        this.countryFormSubmit = index.createEvent(this, "countryFormSubmit", 7);
    }
    formId;
    country;
    setup;
    countryFieldChange;
    countryFormSubmit;
    renderTextField(field, label) {
        return (index.h("ir-validator", { schema: CountrySchema.shape[field], value: this.country[field], valueEvent: TEXT_EVENTS }, index.h("ir-input", { class: { 'country-form__dial-code': field === 'phone_prefix' }, label: label, value: this.country[field], "onText-change": (e) => this.countryFieldChange.emit({ [field]: e.detail }) })));
    }
    render() {
        const { gmt_offset, currency, level_two_naming } = this.country;
        return (index.h("form", { key: '70b90ebb960e8c0cf4d68b9774a7a30baab94701', id: this.formId, class: "editor__form", onSubmit: e => {
                e.preventDefault();
                this.countryFormSubmit.emit();
            } }, index.h("h3", { key: 'e95a096d67326f6e2288fc88958ad805bf498580', class: "editor__heading" }, t.t('Lcz_General', { fallback: 'General' })), this.renderTextField('ref', t.t('Lcz_Reference', { fallback: 'Reference' })), this.renderTextField('english_name', t.t('Lcz_EnglishName', { fallback: 'English name' })), this.renderTextField('abbreviation', t.t('Lcz_Abbreviation', { fallback: 'Abbreviation' })), this.renderTextField('phone_prefix', t.t('Lcz_DialCode', { fallback: 'Dial code' })), index.h("ir-validator", { key: '9d6ddda597232e38a0ced7d1180147d75aea8dfa', schema: CountrySchema.shape.gmt_offset, value: gmt_offset, valueEvent: "" }, index.h("wa-select", { key: '6b9d6d09e3fa5690ad2b3375c6a35fe037b50a75', size: "s", label: t.t('Lcz_GmtOffset', { fallback: 'GMT offset' }), value: gmt_offset?.toString(), defaultValue: gmt_offset?.toString(), onchange: e => this.countryFieldChange.emit({ gmt_offset: Number(e.target.value) }) }, getOffsetOptions(this.setup.gmtOffsets).map(option => (index.h("wa-option", { key: option.value, value: option.value }, option.label))))), index.h("ir-validator", { key: '1292bcb08bb8d5b28c83ea3be4b9886a0ccbe6f8', schema: CountrySchema.shape.currency, value: currency, valueEvent: "" }, index.h("wa-select", { key: '018a817623a4cec9ef80a3fbf59aec362eaaa83d', size: "s", label: t.t('Lcz_BaseCurrency', { fallback: 'Base currency' }), value: currency?.id.toString(), defaultValue: currency?.id.toString(), onchange: e => {
                const id = e.target.value;
                this.countryFieldChange.emit({ currency: this.setup.currencies.find(c => c.id.toString() === id) ?? null });
            } }, this.setup.currencies.map(c => (index.h("wa-option", { key: c.id, value: c.id.toString() }, c.code))))), index.h("wa-select", { key: '03eecc17987a17ef2e297dea9f2be09397ad06fd', class: "editor__field--wide country-form__naming", size: "s", withClear: true, label: t.t('Lcz_LevelTwoNaming', { fallback: 'Level 2 naming' }), value: level_two_naming?.code, defaultValue: level_two_naming?.code, onchange: e => {
                const code = e.target.value;
                this.countryFieldChange.emit({ level_two_naming: this.setup.levelTwoNamings.find(l => l.code === code) ?? null });
            } }, this.setup.levelTwoNamings.map(l => (index.h("wa-option", { key: l.code, value: l.code }, l.description))))));
    }
};
IrCountryEditorForm.style = irCountryEditorFormCss();

const irCountryMarketplacesTableCss = () => `.sc-ir-country-marketplaces-table-h{display:block}.marketplace__countries.sc-ir-country-marketplaces-table{white-space:normal}`;

const searchableTableCss = () => `.pressable.sc-ir-country-marketplaces-table{transition:transform 160ms cubic-bezier(0.23, 1, 0.32, 1)}.pressable.sc-ir-country-marketplaces-table:active{transform:scale(0.97)}@media (prefers-reduced-motion: reduce){.pressable.sc-ir-country-marketplaces-table:active{transform:none}}.searchable-table__toolbar.sc-ir-country-marketplaces-table{display:flex;flex-wrap:wrap;align-items:flex-end;justify-content:space-between;gap:var(--wa-space-s);padding:var(--wa-space-m)}.searchable-table__search.sc-ir-country-marketplaces-table{flex:1 1 12rem;min-width:0;max-width:350px}.searchable-table__search.sc-ir-country-marketplaces-table::part(label),.searchable-table__search.sc-ir-country-marketplaces-table [part~="label"]{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0}.searchable-table__sort.sc-ir-country-marketplaces-table{border-radius:var(--wa-border-radius-s);display:flex;align-items:center;gap:0.5rem;padding:0;border:0;background:none;color:inherit;font:inherit;text-align:start;cursor:pointer}.searchable-table__sort.sc-ir-country-marketplaces-table wa-icon.sc-ir-country-marketplaces-table{font-size:0.75rem}.searchable-table__sort--idle.sc-ir-country-marketplaces-table wa-icon.sc-ir-country-marketplaces-table{opacity:0;transition:opacity 150ms ease}.sortable.sc-ir-country-marketplaces-table:hover .searchable-table__sort--idle.sc-ir-country-marketplaces-table wa-icon.sc-ir-country-marketplaces-table,.searchable-table__sort--idle.sc-ir-country-marketplaces-table:focus-visible wa-icon.sc-ir-country-marketplaces-table{opacity:0.6}@media (hover: none){.searchable-table__sort--idle.sc-ir-country-marketplaces-table wa-icon.sc-ir-country-marketplaces-table{opacity:0.6}}.searchable-table__sort.sc-ir-country-marketplaces-table:focus-visible{outline:var(--wa-focus-ring);outline-offset:var(--wa-focus-ring-offset)}.data-table.sc-ir-country-marketplaces-table{margin-bottom:0;font-variant-numeric:tabular-nums}.table.data-table.sc-ir-country-marketplaces-table thead.sc-ir-country-marketplaces-table th.sc-ir-country-marketplaces-table{color:var(--wa-color-text-quiet)}.table.data-table.sc-ir-country-marketplaces-table .ir-table-row.sc-ir-country-marketplaces-table td.sc-ir-country-marketplaces-table{color:var(--wa-color-text-quiet)}.table.data-table.sc-ir-country-marketplaces-table .ir-table-row.sc-ir-country-marketplaces-table td.sc-ir-country-marketplaces-table:first-child{color:var(--wa-color-text-normal);font-weight:var(--wa-font-weight-bold)}.searchable-table__empty-icon.sc-ir-country-marketplaces-table{color:var(--wa-color-text-quiet)}.row-actions.sc-ir-country-marketplaces-table{display:flex;justify-content:flex-end}.row-action.sc-ir-country-marketplaces-table wa-icon.sc-ir-country-marketplaces-table{color:var(--wa-color-text-quiet);font-size:1.2rem;transition:color 150ms ease}.row-action.sc-ir-country-marketplaces-table:hover wa-icon.sc-ir-country-marketplaces-table,.row-action.sc-ir-country-marketplaces-table:focus-within wa-icon.sc-ir-country-marketplaces-table{color:var(--wa-color-text-normal)}.row-action--danger.sc-ir-country-marketplaces-table wa-icon.sc-ir-country-marketplaces-table,.row-action--danger.sc-ir-country-marketplaces-table:hover wa-icon.sc-ir-country-marketplaces-table,.row-action--danger.sc-ir-country-marketplaces-table:focus-within wa-icon.sc-ir-country-marketplaces-table{color:var(--wa-color-danger-fill-loud)}.searchable-table--fill.sc-ir-country-marketplaces-table{display:flex;flex-direction:column;height:100%}.searchable-table--fill.sc-ir-country-marketplaces-table .table--container.sc-ir-country-marketplaces-table{flex:1 1 0%;min-height:0;overflow-y:auto;scroll-padding-block-start:3rem}.searchable-table--fill.sc-ir-country-marketplaces-table .data-table.sc-ir-country-marketplaces-table{height:auto}.searchable-table--fill.sc-ir-country-marketplaces-table .table.data-table.sc-ir-country-marketplaces-table thead.sc-ir-country-marketplaces-table th.sc-ir-country-marketplaces-table{position:sticky;inset-block-start:0;z-index:3;border-bottom:0 !important;box-shadow:inset 0 -1px 0 var(--wa-color-neutral-border-normal)}`;

const tableCss = () => `.sc-ir-country-marketplaces-table-h{--ir-cell-padding:0.5rem 1rem}.table--container.sc-ir-country-marketplaces-table{overflow-x:auto}.table--container.sc-ir-country-marketplaces-table,.data-table.sc-ir-country-marketplaces-table{height:100%}.ir-table-row.sc-ir-country-marketplaces-table td.sc-ir-country-marketplaces-table{padding:var(--ir-cell-padding) !important;text-align:start;z-index:2;background-color:var(--wa-color-surface-default);white-space:nowrap;color:var(--wa-color-text-normal);box-sizing:border-box;transition-duration:var(--wa-transition-fast)}.table.sc-ir-country-marketplaces-table td.sc-ir-country-marketplaces-table{border-top:0;border-bottom:1px solid var(--wa-color-neutral-border-quiet, #abaeb9);transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.table.sc-ir-country-marketplaces-table tbody.sc-ir-country-marketplaces-table tr.sc-ir-country-marketplaces-table:last-child>td.sc-ir-country-marketplaces-table{border-bottom:0 !important}.cell--align-start.sc-ir-country-marketplaces-table{text-align:start !important}.cell--align-center.sc-ir-country-marketplaces-table{text-align:center !important}.cell--align-end.sc-ir-country-marketplaces-table{text-align:end !important}.table.sc-ir-country-marketplaces-table thead.sc-ir-country-marketplaces-table th.sc-ir-country-marketplaces-table{border:none !important;background:color-mix(in oklab, var(--wa-color-neutral-fill-quiet, #f1f2f3) 60%, transparent);color:var(--wa-color-neutral-on-quiet);padding:0.5rem 1rem !important;text-align:start}.data-table.sc-ir-country-marketplaces-table thead.sc-ir-country-marketplaces-table th.sc-ir-country-marketplaces-table{box-sizing:border-box;background:var(--wa-color-surface-default) !important;padding-top:0.5rem !important;padding-bottom:0.5rem !important;border-bottom:var(--wa-border-style) var(--wa-border-width-s) var(--wa-color-neutral-border-normal) !important;color:var(--wa-color-text-normal)}.empty-row.sc-ir-country-marketplaces-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.sortable.sc-ir-country-marketplaces-table,.ir-table-row.sc-ir-country-marketplaces-table{transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.sortable.sc-ir-country-marketplaces-table{text-transform:capitalize;cursor:pointer}.table.sc-ir-country-marketplaces-table thead.sc-ir-country-marketplaces-table th.sortable.sc-ir-country-marketplaces-table{transition-property:background, border, box-shadow, color;transition-duration:var(--wa-transition-fast);transition-timing-function:var(--wa-transition-easing)}.table.sc-ir-country-marketplaces-table thead.sc-ir-country-marketplaces-table th.sortable.sc-ir-country-marketplaces-table:hover{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.table.sc-ir-country-marketplaces-table thead.sc-ir-country-marketplaces-table th.sortable.sc-ir-country-marketplaces-table:active{color:var(--wa-color-on-quiet, var(--wa-color-neutral-on-quiet));background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.sortable.sc-ir-country-marketplaces-table:active{color:#212529;background-color:#e2e8f0;border-color:#d3d9df}.sortable.sc-ir-country-marketplaces-table svg.sc-ir-country-marketplaces-table{color:var(--wa-color-brand-fill-loud)}.ir-table-row.sc-ir-country-marketplaces-table:hover td.sc-ir-country-marketplaces-table{background:var(--wa-color-neutral-fill-quiet, #f1f2f3) !important}.--clickable.ir-table-row.sc-ir-country-marketplaces-table:hover td.sc-ir-country-marketplaces-table{background-color:var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)) !important}.--clickable.ir-table-row.sc-ir-country-marketplaces-table:active td.sc-ir-country-marketplaces-table{background-color:color-mix(in oklab, var(--wa-color-fill-quiet, var(--wa-color-neutral-fill-quiet)), var(--wa-color-mix-active)) !important}.selected.sc-ir-country-marketplaces-table td.sc-ir-country-marketplaces-table{background:var(--wa-color-brand-fill-quiet) !important;border-color:var(--wa-color-neutral-border-quiet) !important;color:var(--gray-dark) !important;transition:color 0.15s ease-in-out,     background-color 0.15s ease-in-out,     border-color 0.15s ease-in-out,     box-shadow 0.15s ease-in-out}.selected.ir-table-row.sc-ir-country-marketplaces-table:hover td.sc-ir-country-marketplaces-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-hover)) !important}.selected.ir-table-row.sc-ir-country-marketplaces-table:active td.sc-ir-country-marketplaces-table{background-color:color-mix(in oklab, var(--wa-color-fill-normal, var(--wa-color-brand-fill-normal)), var(--wa-color-mix-active)) !important}.data-table.sc-ir-country-marketplaces-table .empty-row.sc-ir-country-marketplaces-table{height:50vh !important;text-align:center;color:var(--wa-color-gray-60)}.data-table--pagination.sc-ir-country-marketplaces-table{padding:0.5rem 1rem;background:var(--wa-color-surface-default);border-top:1px solid var(--wa-color-neutral-90)}.sticky-column.sc-ir-country-marketplaces-table{position:sticky !important;inset-inline-end:0;background-color:var(--wa-color-surface-default, white)}`;

const IrCountryMarketplacesTable = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.linkMarketplace = index.createEvent(this, "linkMarketplace", 7);
        this.unlinkMarketplace = index.createEvent(this, "unlinkMarketplace", 7);
        this.marketplaceChange = index.createEvent(this, "marketplaceChange", 7);
    }
    marketplaces = [];
    /** Every saved marketplace, linked or not. Their names cannot be given to another one. */
    savedMarketplaces = [];
    view = INITIAL_TABLE_VIEW;
    linkMarketplace;
    unlinkMarketplace;
    /** A marketplace renamed in the table itself. */
    marketplaceChange;
    columnHelper = useTable.createColumnHelper();
    canRename(marketplace, name) {
        const result = MarketplaceSchema.shape.name.safeParse(name);
        if (!result.success)
            return false;
        const others = [...this.savedMarketplaces, ...this.marketplaces].filter(({ id }) => id !== marketplace.id);
        return !others.some(other => other.name.toLowerCase() === result.data.toLowerCase());
    }
    /** Built on render so the headers follow a language switch. */
    get columns() {
        return [
            this.columnHelper.accessor('name', {
                header: t.t('Lcz_Name', { fallback: 'Name' }),
                cell: info => {
                    const { id, name } = info.row.original;
                    return (index.h("ir-editable-cell", { label: t.t('Lcz_Name', { fallback: 'Name' }), value: name, validate: text => this.canRename(info.row.original, text), onCellCommit: e => this.marketplaceChange.emit({ id, name: e.detail }) }, name));
                },
            }),
            this.columnHelper.accessor(marketplace => marketplace.countryNames.join(', '), {
                id: 'countries',
                header: t.t('Lcz_LinkedCountries', { fallback: 'Linked countries' }),
                cell: info => index.h("span", { class: "marketplace__countries" }, info.getValue()),
            }),
            this.columnHelper.display({
                id: ACTIONS_COLUMN,
                header: '',
                cell: info => (index.h("div", { class: "row-actions" }, index.h(RowAction, { icon: "trash-can", label: t.t('Lcz_UnlinkMarketplace', { fallback: 'Unlink %1', params: [info.row.original.name] }), onAction: () => this.unlinkMarketplace.emit(info.row.original) }))),
            }),
        ];
    }
    render() {
        return (index.h(index.Host, { key: 'b58f0a192581240cb44d07d9dd0d7730165cade8' }, index.h(SearchableTable, { key: '8474724c864f47ec317b709fa772ff1d0913e528', rows: this.marketplaces, columns: this.columns, view: this.view, onViewChange: view => (this.view = view), searchLabel: t.t('Lcz_SearchMarketplaces', { fallback: 'Search marketplaces' }), recordLabel: t.t('Lcz_MarketplacesRecordLabel', { fallback: 'marketplaces' }), emptyIcon: "store", emptyMessage: t.t('Lcz_NoMarketplacesYet', { fallback: 'No marketplaces yet' }), action: index.h(AddAction, { label: t.t('Lcz_LinkMarketplace', { fallback: 'Link marketplace' }), onAction: () => this.linkMarketplace.emit() }) })));
    }
};
IrCountryMarketplacesTable.style = irCountryMarketplacesTableCss() + (searchableTableCss() + tableCss());

const irCustomButtonCss = () => `:host{display:block}.ir__custom-button{width:100%}.ir__custom-button.--icon::part(base){height:auto;width:auto;padding:0}.ir__custom-button::part(base){height:var(--ir-c-btn-height, var(--wa-form-control-height));padding:var(--ir-c-btn-padding, 0 var(--wa-form-control-padding-inline));font-size:var(--ir-c-btn-font-size, auto)}.ir__custom-button.--link::part(base){height:fit-content;padding:0}.ir-button__link:focus{outline:none}.ir-button__link:focus-visible{outline:var(--wa-focus-ring);outline-offset:var(--wa-focus-ring-offset)}.ir-button__link{display:inline-flex;align-items:center;justify-content:center;padding:0;font-family:inherit;font-size:var(--wa-form-control-value-font-size);font-weight:var(--wa-font-weight-action);line-height:calc(var(--wa-form-control-height) - var(--border-width) * 2);text-decoration:none;vertical-align:middle;white-space:nowrap;border-style:var(--wa-border-style);border-width:max(1px, var(--wa-form-control-border-width));border-radius:var(--wa-form-control-border-radius);transition-property:background, border, box-shadow, color;transition-duration:var(--wa-transition-fast);transition-timing-function:var(--wa-transition-easing);cursor:pointer;user-select:none;-webkit-user-select:none;color:var(--wa-color-brand-fill-loud);background-color:transparent;border-color:transparent}.ir-button__link:hover,.ir-button__link:active{color:var(--wa-color-on-quiet, var(--wa-color-brand-on-quiet));}.ir-button__link:focus-visible{outline:var(--wa-focus-ring);outline-offset:var(--wa-focus-ring-offset)}`;

const IrCustomButton = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.clickHandler = index.createEvent(this, "clickHandler", 7);
    }
    get el() { return index.getElement(this); }
    link;
    iconBtn;
    /** The button's theme variant. Defaults to `neutral` if not within another element with a variant. */
    variant;
    /** The button's visual appearance. */
    appearance;
    /** The button's size. */
    size = 's';
    /** Draws the button with a caret. Used to indicate that the button triggers a dropdown menu or similar behavior. */
    withCaret;
    /** Disables the button. Does not apply to link buttons. */
    disabled;
    /** Draws the button in a loading state. */
    loading;
    /** Draws a pill-style button with rounded edges. */
    pill;
    /**
     * The type of button. Note that the default value is `button` instead of `submit`, which is opposite of how native
     * `<button>` elements behave. When the type is `submit`, the button will submit the surrounding form.
     */
    type = 'button';
    /**
     * The name of the button, submitted as a name/value pair with form data, but only when this button is the submitter.
     * This attribute is ignored when `href` is present.
     */
    name;
    /**
     * The value of the button, submitted as a pair with the button's name as part of the form data, but only when this
     * button is the submitter. This attribute is ignored when `href` is present.
     */
    value;
    /** When set, the underlying button will be rendered as an `<a>` with this `href` instead of a `<button>`. */
    href;
    /** Tells the browser where to open the link. Only used when `href` is present. */
    target;
    /** When using `href`, this attribute will map to the underlying link's `rel` attribute. */
    rel;
    /** Tells the browser to download the linked file as this filename. Only used when `href` is present. */
    download;
    /**
     * The "form owner" to associate the button with. If omitted, the closest containing form will be used instead. The
     * value of this attribute must be an id of a form in the same document or shadow root as the button.
     */
    form;
    /** Used to override the form owner's `action` attribute. */
    formAction;
    /** Used to override the form owner's `enctype` attribute.  */
    formEnctype;
    /** Used to override the form owner's `method` attribute.  */
    formMethod;
    /** Used to override the form owner's `novalidate` attribute. */
    formNoValidate;
    /** Used to override the form owner's `target` attribute. */
    formTarget;
    clickHandler;
    handleButtonClick(e) {
        this.clickHandler.emit(e);
    }
    render() {
        if (this.link) {
            return (index.h("button", { class: "ir-button__link", onClick: e => {
                    this.clickHandler.emit(e);
                } }, index.h("slot", { slot: "start", name: "start" }), index.h("slot", null), index.h("slot", { slot: "end", name: "end" })));
        }
        return (index.h(index.Host, null, index.h("wa-button", { onClick: e => {
                this.handleButtonClick(e);
            },
            /* core button props */
            type: this.type, size: this.size, class: `ir__custom-button ${this.iconBtn ? '--icon' : ''} ${this.link ? '--link' : ''}`, disabled: this.disabled, appearance: this.link ? 'plain' : this.appearance, loading: this.loading, "with-caret": this.withCaret, variant: this.link ? 'brand' : this.variant, pill: this.pill,
            /* link-related props */
            href: this.href, target: this.target, rel: this.rel, download: this.download,
            /* form-related props */
            name: this.name, value: this.value, form: this.form, "form-action": this.formAction, "form-enctype": this.formEnctype, "form-method": this.formMethod, "form-no-validate": this.formNoValidate, "form-target": this.formTarget, exportparts: "base, start, label, end, caret, spinner" }, index.h("slot", { slot: "start", name: "start" }), index.h("slot", null), index.h("slot", { slot: "end", name: "end" }))));
    }
};
IrCustomButton.style = irCustomButtonCss();

const irDateSelectCss = () => `:host{display:flex;--arrow-size:0.375rem;--max-width:25rem;--show-duration:100ms;--hide-duration:100ms;--arrow-diagonal-size:calc((var(--arrow-size) * sin(45deg)));font-size:var(--wa-font-size-m);line-height:var(--wa-line-height-normal);text-align:start;white-space:normal}.ir-date-select__control{width:100%;display:flex}.ir-date-select__calendar{display:flex;flex-direction:column;width:max-content;max-width:var(--max-width);padding:var(--wa-space-m);background-color:var(--wa-color-surface-default);border:var(--wa-panel-border-width) solid var(--wa-color-surface-border);border-radius:var(--wa-panel-border-radius);border-style:var(--wa-panel-border-style);box-shadow:var(--wa-shadow-l);color:var(--wa-color-text-normal);user-select:none;-webkit-user-select:none}.ir-date-select__popup{--arrow-size:inherit;--show-duration:inherit;--hide-duration:inherit;pointer-events:auto}.ir-date-select__popup::part(arrow){background-color:var(--wa-color-surface-default);border-top:none;border-inline-start:none;border-bottom:solid var(--wa-panel-border-width) var(--wa-color-surface-border);border-inline-end:solid var(--wa-panel-border-width) var(--wa-color-surface-border);box-shadow:none}.ir-date-select__control[aria-disabled='true']{opacity:0.5;cursor:not-allowed !important;pointer-events:none}.ir-date-select__calendar{min-height:280px}.ir-date-select__trigger,.ir-date-select__input{width:100%}`;

var __decorate$3 = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function")
        r = Reflect.decorate(decorators, target, key, desc);
    else
        for (var i = decorators.length - 1; i >= 0; i--)
            if (d = decorators[i])
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
const IrDateSelect = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.datePickerFocus = index.createEvent(this, "datePickerFocus", 7);
        this.datePickerBlur = index.createEvent(this, "datePickerBlur", 7);
        this.dateChanged = index.createEvent(this, "dateChanged", 7);
    }
    get el() { return index.getElement(this); }
    withClear;
    placeholder;
    label;
    dates;
    /**
     * Determines whether the date picker is rendered inline or in a pop-up.
     * If `true`, the picker is always visible inline.
     */
    inline = false;
    /**
     * The initially selected date; can be a `Date` object or a string recognized by `AirDatepicker`.
     */
    date = null;
    /**
     * Enables multiple dates.
     * If `true`, multiple selection is allowed.
     * If you pass a number (e.g. 3), that is the maximum number of selectable dates.
     */
    multipleDates = false;
    /**
     * Whether the picker should allow range selection (start and end date).
     */
    range = false;
    /**
     * Format for the date as it appears in the input field.
     * Follows the `AirDatepicker` format rules.
     */
    dateFormat = 'yyyy-MM-dd';
    /**
     * Enables the timepicker functionality (select hours and minutes).
     */
    timepicker = false;
    /**
     * The earliest date that can be selected.
     */
    minDate;
    /**
     * The latest date that can be selected.
     */
    maxDate;
    /**
     * Disables the input and prevents interaction.
     */
    disabled = false;
    /**
     * Closes the picker automatically after a date is selected.
     */
    autoClose = true;
    /**
     * Shows days from previous/next month in the current month's calendar.
     */
    showOtherMonths = true;
    /**
     * Allows selecting days from previous/next month shown in the current view.
     */
    selectOtherMonths = true;
    /**
     * Controls how the date picker is triggered.
     * - **`true`**: The picker can be triggered by custom UI elements (provided via a `<slot name="trigger">`).
     * - **`false`**: A default button input is used to open the picker.
     *
     * Defaults to `false`.
     */
    customPicker = false;
    /**
     * Pass a container element if you need the date picker to be appended to a specific element
     * for styling or positioning (particularly for arrow rendering).
     * If not provided, it defaults to `this.el`.
     */
    container;
    /**
     * If `true`, the date picker instance is destroyed and rebuilt each time the `date` prop changes.
     * This can be useful if you need the picker to fully re-initialize in response to dynamic changes,
     * but note that it may affect performance if triggered frequently.
     * Defaults to `false`.
     */
    forceDestroyOnUpdate = false;
    /**
     * If `true`, the component will emit a `dateChanged` event when the selected date becomes empty (null).
     * Otherwise, empty-date changes will be ignored (no event emitted).
     *
     * Defaults to `false`.
     */
    emitEmptyDate = false;
    /**
     * Styles for the trigger container
     */
    triggerContainerStyle = '';
    isActive = false;
    currentDate;
    slotManagerHasSlot = 0;
    isValid;
    datePickerFocus;
    datePickerBlur;
    dateChanged;
    static instanceCounter = 0;
    popupId;
    SLOT_NAMES = ['label', 'start', 'end', 'clear-icon', 'hide-password-icon', 'show-password-icon', 'hint'];
    // Create slot manager with state change callback
    slotManager = slot.createSlotManager(null, // Will be set in componentWillLoad
    this.SLOT_NAMES, () => {
        // Trigger re-render when slot state changes
        this.slotManagerHasSlot++;
    });
    airDatePickerRef;
    componentWillLoad() {
        IrDateSelect.instanceCounter += 1;
        this.popupId = `ir-date-select-popup-${IrDateSelect.instanceCounter}`;
        this.slotManager = slot.createSlotManager(this.el, this.SLOT_NAMES, () => {
            this.slotManagerHasSlot++;
        });
        this.slotManager.initialize();
        if (this.el.hasAttribute('aria-invalid')) {
            this.isValid = this.el.getAttribute('aria-invalid');
        }
        if (this.date) {
            this.currentDate = moment.hooks(this.date);
        }
    }
    componentDidLoad() {
        this.slotManager.setupListeners();
    }
    disconnectedCallback() {
        this.slotManager.destroy();
    }
    handleAriaInvalidChange(newVal, oldVal) {
        if (newVal !== oldVal)
            this.isValid = newVal;
    }
    handleDatePropChange(newDate) {
        this.currentDate = newDate ? moment.hooks(newDate) : null;
    }
    async clear() {
        this.airDatePickerRef?.clearDatePicker();
    }
    async show() {
        this.isActive = true;
    }
    async hide() {
        this.isActive = false;
    }
    togglePicker() {
        this.isActive ? this.hide() : this.show();
    }
    handleKeyDown(event) {
        switch (event.key) {
            case 'Enter':
            case ' ':
                event.preventDefault();
                this.togglePicker();
                break;
            case 'Escape':
                if (this.isActive) {
                    event.preventDefault();
                    this.hide();
                }
                break;
        }
    }
    get _label() {
        if (this.range) {
            return this.dates.map(d => irDate.formatDate(d, { style: 'medium' })).join(' → ');
        }
        if (!this.currentDate) {
            return null;
        }
        return irDate.formatDate(this.currentDate, { style: 'medium', withTime: this.timepicker ? 'short' : undefined });
    }
    render() {
        return (index.h(index.Host, { key: '87f969ad0aa42cf0c225b97e09b43e4d918e5b09', class: {
                'ir-date-select': true,
                'ir-date-select--active': this.isActive,
                'ir-date-select--inline': this.inline,
                'ir-date-select--disabled': this.disabled,
            } }, index.h("wa-popup", { key: '3ac9c42e9baa06ad0eeb0bdd6345733ce28e68c3', arrow: true, part: "base", placement: "bottom", flip: true, shift: true, "auto-size": "vertical", "auto-size-padding": 10, active: this.isActive, class: "ir-date-select__popup" }, index.h("div", { key: 'be609739dc8d69abd30f1e667a908084af412916', slot: "anchor", part: "anchor", class: "ir-date-select__trigger" }, index.h("div", { key: '3f36f595f9bc136ad4502288c2dec9056cb8826c', part: "combobox", class: "ir-date-select__control", role: "combobox", tabindex: this.disabled ? -1 : 0, "aria-haspopup": "dialog", "aria-expanded": this.isActive ? 'true' : 'false', "aria-controls": this.popupId, "aria-disabled": this.disabled ? 'true' : 'false', "aria-label": t.t('Lcz_SelectDate', { fallback: 'Select date' }), onClick: !this.disabled ? this.togglePicker.bind(this) : undefined, onKeyDown: !this.disabled ? this.handleKeyDown.bind(this) : undefined }, index.h("slot", { key: 'e72d810203eb69133dd8ef1a0818e39db00627ce', name: "trigger" }, index.h("ir-input", { key: 'd5d97f3566ca5e4e2829341a6a25faac30960e7f', disabled: this.disabled, class: "ir-date-select__input", placeholder: this.placeholder, withClear: this.withClear, tabIndex: !this.customPicker && !this.disabled ? 0 : undefined, "aria-expanded": !this.customPicker ? String(this.isActive) : undefined, "aria-disabled": this.disabled ? 'true' : undefined, "aria-invalid": this.isValid, readonly: true, defaultValue: this._label, label: this.label, value: this._label }, this.slotManager.hasSlot('label') && index.h("slot", { key: '33938283cc2d44f7532a7a906a9a7e8a5216d985', name: "label", slot: "label" }), this.slotManager.hasSlot('start') && index.h("slot", { key: '7fc39301e9e515952897a81991768dd6bdaf31f4', name: "start", slot: "start" }), this.slotManager.hasSlot('end') && index.h("slot", { key: '4f31fb59d46de2f9450ac45b44a78d1b324ee538', name: "end", slot: "end" }), this.slotManager.hasSlot('clear-icon') && index.h("slot", { key: 'a309ffe5f45f0f8e7abcfb5e976f19b84720894c', name: "clear-icon", slot: "clear-icon" }), this.slotManager.hasSlot('hint') && index.h("slot", { key: 'a6b6dca5dec302f021b1c9cab3eea303ee4c2612', name: "hint", slot: "hint" }))))), index.h("div", { key: 'cdaa9b05852a0e1719bf66d84a5188a36b68fb22', part: "body", id: this.popupId, class: "ir-date-select__calendar", role: "dialog", "aria-modal": "false", "aria-label": t.t('Lcz_DateSelectionDialog', { fallback: 'Date selection dialog' }) }, index.h("ir-air-date-picker", { key: 'be87f1cfc11129b831d236f270d41e8470fb85d5', ref: el => (this.airDatePickerRef = el), withClear: this.withClear, placeholder: this.placeholder, label: this.label, dates: this.dates, inline: this.inline, date: this.date, multipleDates: this.multipleDates, range: this.range, dateFormat: this.dateFormat, timepicker: this.timepicker, minDate: this.minDate, maxDate: this.maxDate, disabled: this.disabled, autoClose: this.autoClose, showOtherMonths: this.showOtherMonths, selectOtherMonths: this.selectOtherMonths, customPicker: this.customPicker, container: this.container, forceDestroyOnUpdate: this.forceDestroyOnUpdate, emitEmptyDate: this.emitEmptyDate, onDateChanged: e => {
                e.stopImmediatePropagation();
                e.stopPropagation();
                this.currentDate = e.detail?.start;
                this.dateChanged.emit(e.detail);
                const shouldClose = this.autoClose && (!this.range || (this.range && e.detail.dates.length > 1));
                if (shouldClose) {
                    this.hide();
                }
            } }), index.h("slot", { key: '739c8d22c95d8b7dd4b4943e1384bf021d902b83' })))));
    }
    static get watchers() { return {
        "aria-invalid": [{
                "handleAriaInvalidChange": 0
            }],
        "date": [{
                "handleDatePropChange": 0
            }]
    }; }
};
__decorate$3([
    ClickOutside.ClickOutside()
], IrDateSelect.prototype, "hide", null);
IrDateSelect.style = irDateSelectCss();

/**
 * Decorator: call on a method that *acquires* an overflow lock for the host under a specific tag.
 * Example:
 *   @OverflowAdd('modal')
 *   openModal() { ... }
 *
 * NOTE: this decorator no longer controls overflow (body locking). It's kept as a
 * pass-through so existing usages keep compiling. It still ensures the
 * `--ir-scrollbar-width` CSS variable is available on `:root`.
 */
function OverflowAdd(tag = 'data-ir-overflow') {
    return (_proto, _methodName, descriptor) => {
        const original = descriptor?.value;
        descriptor.value = function (...args) {
            // const host = getOverflowHost(this);
            // if (host) {
            //   addOverflowForHost(host, tag);
            // }
            ensureStyleForTag(tag);
            return original?.apply(this, args);
        };
        return descriptor;
    };
}
/**
 * Decorator: call on a method that *releases* an overflow lock for the host under a specific tag.
 * Example:
 *   @OverflowRelease('modal')
 *   closeModal() { ... }
 *
 * NOTE: this decorator no longer controls overflow (body locking). It's kept as a
 * pass-through so existing usages keep compiling.
 */
function OverflowRelease(_tag = 'data-ir-overflow') {
    return (_proto, _methodName, descriptor) => {
        const original = descriptor?.value;
        descriptor.value = function (...args) {
            // const host = getOverflowHost(this);
            // if (host) {
            //   removeOverflowForHost(host, tag);
            // }
            return original?.apply(this, args);
        };
        return descriptor;
    };
}
/** Host augmentation so we can track how many locks this host has per tag. */
// export interface HTMLOverflowHostElement extends HTMLStencilElement {
//   __overflowTags__?: Map<string, number>;
// }
// interface TagRegistryEntry {
//   hosts: Set<HTMLElement>;
//   count: number;
// }
/* ---------------------- Core registry & body lock logic --------------------- */
// const TAG_REGISTRY: Map<string, TagRegistryEntry> = new Map();
// Attribute on <body> that holds a space-separated list of active tags
// const BODY_ATTR = 'data-overflow-locks';
// Style element id prefix for per-tag CSS
const STYLE_ID_PREFIX = 'overflow-style-';
/** Ensure a <style> for this tag exists (once) and targets the body attr ApiClient. */
function ensureStyleForTag(tag) {
    if (!isDomAvailable())
        return;
    const styleId = STYLE_ID_PREFIX + tag;
    if (document.getElementById(styleId))
        return;
    // Determine if page has vertical overflow
    const hasOverflow = document.documentElement.scrollHeight > window.innerHeight;
    // Calculate scrollbar width (0 if no overflow)
    const scrollbarWidth = hasOverflow ? window.innerWidth - document.documentElement.clientWidth : 0;
    // const css = `
    //   /* Auto-inserted overflow lock for "${tag}" */
    //   body[${BODY_ATTR}~="${tag}"] {
    //     overflow: hidden !important;
    //     /* margin-inline-end respects LTR/RTL direction */
    //     margin-inline-end: ${scrollbarWidth}px !important;
    //   }
    // `.trim();
    const css = `
  :root{
    --ir-scrollbar-width:${scrollbarWidth}px;
  }
  .wa-scroll-lock body{
    overflow:hidden !important;
    margin-inline-end:var(--wa-scroll-lock-size);
  }
 
  
  
  `.trim();
    const style = document.createElement('style');
    style.id = styleId;
    style.textContent = css;
    document.head.appendChild(style);
}
/** Add the tag ApiClient to body’s data-overflow-locks (space-separated tokens). */
// function addBodyTag(tag: string) {
//   if (!isDomAvailable()) return;
//
//   ensureStyleForTag(tag);
//
//   const body = document.body;
//   const current = (body.getAttribute(BODY_ATTR) || '').trim();
//   const tokens = new Set(current ? current.split(/\s+/) : []);
//   if (!tokens.has(tag)) {
//     tokens.add(tag);
//     body.setAttribute(BODY_ATTR, Array.from(tokens).join(' '));
//   }
// }
/** Remove the tag ApiClient from body’s data-overflow-locks. */
// function removeBodyTag(tag: string) {
//   if (!isDomAvailable()) return;
//
//   const body = document.body;
//   const current = (body.getAttribute(BODY_ATTR) || '').trim();
//   if (!current) return;
//
//   const tokens = new Set(current.split(/\s+/));
//   if (tokens.delete(tag)) {
//     const next = Array.from(tokens).join(' ');
//     if (next) body.setAttribute(BODY_ATTR, next);
//     else body.removeAttribute(BODY_ATTR);
//   }
// }
/** Register a host under a tag, and lock the body for that tag if it’s the first. */
// function addOverflowForHost(host: HTMLOverflowHostElement, tag: string) {
//   if (!host || !isDomAvailable()) return;
//
//   // Track on host
//   host.__overflowTags__ ||= new Map<string, number>();
//   const counts = host.__overflowTags__;
//   const previous = counts.get(tag) ?? 0;
//   counts.set(tag, previous + 1);
//
//   // Track globally
//   let entry = TAG_REGISTRY.get(tag);
//   if (!entry) {
//     entry = { hosts: new Set<HTMLElement>(), count: 0 };
//     TAG_REGISTRY.set(tag, entry);
//   }
//
//   if (previous === 0) {
//     entry.hosts.add(host as any);
//   }
//
//   entry.count += 1;
//
//   // If this is the first active lock for this tag, lock the body for this tag
//   if (entry.count === 1) {
//     addBodyTag(tag);
//   }
//
//   // Safety: auto-clean on detach
//   attachDisconnectCleanup(host);
// }
/** Unregister a host from a tag, and possibly unlock the body for that tag. */
// function removeOverflowForHost(host: HTMLOverflowHostElement, tag: string) {
//   if (!host || !isDomAvailable()) return;
//
//   // Update host
//   const counts = host.__overflowTags__;
//   if (!counts) return;
//
//   const current = counts.get(tag);
//   if (!current) return;
//
//   if (current > 1) {
//     counts.set(tag, current - 1);
//   } else {
//     counts.delete(tag);
//     if (counts.size === 0) {
//       delete host.__overflowTags__;
//     }
//   }
//
//   // Update global registry
//   const entry = TAG_REGISTRY.get(tag);
//   if (!entry) return;
//
//   entry.count = Math.max(0, entry.count - 1);
//
//   if (current === 1) {
//     entry.hosts.delete(host as any);
//   }
//
//   if (entry.count === 0) {
//     TAG_REGISTRY.delete(tag);
//     removeBodyTag(tag);
//     // Optional: also remove the injected style node if you prefer cleanup:
//     // const style = document.getElementById(STYLE_ID_PREFIX + tag);
//     // style?.remove();
//   }
// }
/** If a host is removed from the DOM without calling release, auto-clean its tags. */
// function attachDisconnectCleanup(host: HTMLOverflowHostElement) {
//   if (!host || !isDomAvailable() || typeof MutationObserver === 'undefined') return;
//   // Don’t attach multiple observers to the same host
//   if ((host as any).__overflowObserver__) return;
//
//   const obs = new MutationObserver(() => {
//     // If host is no longer connected, clear all tags it owned
//     if (!host.isConnected) {
//       const tagEntries = host.__overflowTags__ ? Array.from(host.__overflowTags__.entries()) : [];
//       tagEntries.forEach(([tag, count]) => {
//         for (let i = 0; i < count; i += 1) {
//           removeOverflowForHost(host, tag);
//         }
//       });
//       obs.disconnect();
//       delete (host as any).__overflowObserver__;
//     }
//   });
//
//   obs.observe(document.documentElement, { childList: true, subtree: true });
//   (host as any).__overflowObserver__ = obs;
// }
// function getOverflowHost(instance: any): HTMLOverflowHostElement | null {
//   if (!isDomAvailable()) return null;
//
//   try {
//     return getElement(instance) as HTMLOverflowHostElement;
//   } catch {
//     return null;
//   }
// }
function isDomAvailable() {
    return typeof window !== 'undefined' && typeof document !== 'undefined';
}

/**
 * Finds the first visible field marked `autofocus`, looking inside nested components too.
 * Reads the property, not the attribute: `ir-input` and friends keep `autofocus` as a property only.
 * Stops at the first match and stays out of `wa-*` internals, where `autofocus` is set on the element itself.
 */
function findAutofocusField(root) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_ELEMENT);
    while (walker.nextNode()) {
        const el = walker.currentNode;
        if (el.autofocus && !el.disabled && el.checkVisibility()) {
            return el;
        }
        if (el.shadowRoot && !el.localName.startsWith('wa-')) {
            const nested = findAutofocusField(el.shadowRoot);
            if (nested) {
                return nested;
            }
        }
    }
    return null;
}
/**
 * Focuses the `autofocus` field of a dialog or drawer that has just opened. `wa-dialog` and `wa-drawer` do this for
 * their own children, but through our wrappers they only see `<slot>` elements and focus the dialog box instead.
 *
 * Call it once, when the opening animation is over. It does nothing if the focus has already moved to a field.
 *
 * @param host the wrapper that holds the slotted content
 * @param overlay the `wa-dialog` or `wa-drawer` it renders
 */
function focusAutofocusField(host, overlay) {
    if (overlay?.shadowRoot?.activeElement?.localName !== 'dialog') {
        return;
    }
    const field = findAutofocusField(host);
    if (field?.focusInput) {
        field.focusInput();
    }
    else {
        field?.focus();
    }
}

const irDialogCss = () => `.ir-dialog__footer{display:flex;align-items:center;gap:1rem;justify-content:flex-end;width:100%}.dialog__loader-container{display:flex;flex-direction:column;justify-content:center;align-items:center;height:100%;width:100%;min-height:50px;min-width:31rem}#dialog-overview::part(title){color:var(--wa-color-text-normal);text-align:start}`;

var __decorate$2 = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function")
        r = Reflect.decorate(decorators, target, key, desc);
    else
        for (var i = decorators.length - 1; i >= 0; i--)
            if (d = decorators[i])
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
const SLOT_NAMES$1 = ['label', 'header-actions', 'footer'];
const IrDialog = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.irDialogShow = index.createEvent(this, "irDialogShow", 7);
        this.irDialogHide = index.createEvent(this, "irDialogHide", 7);
        this.irDialogAfterShow = index.createEvent(this, "irDialogAfterShow", 7);
        this.irDialogAfterHide = index.createEvent(this, "irDialogAfterHide", 7);
    }
    get el() { return index.getElement(this); }
    /**
     * The dialog's label as displayed in the header.
     * You should always include a relevant label, as it is required for proper accessibility.
     * If you need to display HTML, use the label slot instead.
     */
    label;
    /**
     * Indicates whether or not the dialog is open.
     * Toggle this attribute to show and hide the dialog.
     * It goes back to `false` by itself when the user dismisses the dialog.
     */
    open;
    /**
     * Disables the header.
     * This will also remove the default close button.
     */
    withoutHeader;
    /**
     * When enabled, the dialog will be closed when the user clicks outside of it.
     */
    lightDismiss = true;
    /**
     * Emitted when the dialog opens.
     */
    irDialogShow;
    /**
     * Emitted once each time the dialog is requested to close.
     * Calling event.preventDefault() will prevent the dialog from closing.
     * You can inspect event.detail.source to see which element caused the dialog to close.
     * If the source is the dialog element itself, the user has pressed Escape or the dialog has been closed programmatically.
     * Avoid using this unless closing the dialog will result in destructive behavior such as data loss.
     */
    irDialogHide;
    /**
     * Emitted after the dialog opens and all animations are complete.
     */
    irDialogAfterShow;
    /**
     * Emitted after the dialog closes and all animations are complete.
     */
    irDialogAfterHide;
    slotStateVersion = 0; // Trigger re-renders when slots change
    slotManager;
    dialogRef;
    /** True from the moment `wa-dialog` requests to close until the close animation is over. */
    isClosing = false;
    // Slots are tracked per connection, so a dialog that is moved in the DOM keeps working.
    connectedCallback() {
        this.slotManager = new slot.SlotManager(this.el, SLOT_NAMES$1, () => this.slotStateVersion++, { shallow: true });
        this.slotManager.initialize();
        this.slotManager.setupListeners();
        this.slotStateVersion++;
    }
    disconnectedCallback() {
        this.slotManager.destroy();
        this.isClosing = false;
    }
    async openModal() {
        this.open = true;
    }
    async closeModal() {
        this.open = false;
    }
    /**
     * Pushes `open` to the native dialog by hand instead of through JSX. `wa-dialog` changes its own `open`, which a
     * virtual DOM diff cannot see, and setting it to `false` while it is closing makes it request the close again.
     */
    syncOpen() {
        if (this.dialogRef && !this.isClosing) {
            this.dialogRef.open = !!this.open;
        }
    }
    setDialogRef = (el) => {
        this.dialogRef = el;
        this.syncOpen();
    };
    /**
     * Nested Web Awesome components (dropdowns, selects, tooltips) emit their own
     * composed `wa-show`/`wa-hide`, which bubble through the slot into these
     * handlers. Acting on them would close the dialog when a menu closes, so only
     * the dialog's own events count.
     */
    isOwnEvent(e) {
        return e.target === e.currentTarget;
    }
    handleWaShow = (e) => {
        if (this.isOwnEvent(e)) {
            this.emitDialogShow(e);
        }
    };
    handleWaHide = (e) => {
        if (this.isOwnEvent(e)) {
            this.emitDialogHide(e);
        }
    };
    handleWaAfterShow = (e) => {
        if (this.isOwnEvent(e)) {
            e.stopImmediatePropagation();
            this.irDialogAfterShow.emit();
            focusAutofocusField(this.el, this.dialogRef);
        }
    };
    handleWaAfterHide = async (e) => {
        if (!this.isOwnEvent(e)) {
            return;
        }
        e.stopImmediatePropagation();
        this.irDialogAfterHide.emit();
        // Lets wa-dialog settle on closed first, otherwise it would not notice being reopened.
        await this.dialogRef?.updateComplete;
        this.isClosing = false;
        this.syncOpen();
    };
    emitDialogShow(e) {
        e.stopImmediatePropagation();
        this.irDialogShow.emit();
    }
    emitDialogHide(e) {
        e.stopImmediatePropagation();
        // A second click on a close button during the animation requests the close again.
        if (this.isClosing) {
            return;
        }
        // Set before emitting, so a listener that turns `open` off does not request the close again either.
        this.isClosing = true;
        if (this.irDialogHide.emit(e.detail).defaultPrevented) {
            e.preventDefault();
            this.isClosing = false;
            this.open = true;
            return;
        }
        this.open = false;
    }
    render() {
        return (index.h("wa-dialog", { key: 'b325c92694c67ae3ee5b996a440b5787977010b9', ref: this.setDialogRef, "onwa-hide": this.handleWaHide, "onwa-show": this.handleWaShow, "onwa-after-hide": this.handleWaAfterHide, "onwa-after-show": this.handleWaAfterShow, label: this.label ?? '', id: "dialog-overview", style: { '--width': 'var(--ir-dialog-width,31rem)' }, "without-header": this.withoutHeader, lightDismiss: this.lightDismiss, exportparts: "dialog, header, header-actions, title, close-button, close-button__base, body, footer" }, this.slotManager.hasSlot('header-actions') && index.h("slot", { key: 'f8d47639d61279102700bb209f6d41aa6ee3d478', name: "header-actions", slot: "header-actions" }), this.slotManager.hasSlot('label') && index.h("slot", { key: '60fb760fef2e923dcbbd085e12b09a72cb74ca00', name: "label", slot: "label" }), index.h("slot", { key: 'cbf61ee4d3afd2f038b70e879680e8b4c852b154' }), this.slotManager.hasSlot('footer') && index.h("slot", { key: 'b784f8e283392c5c220faeb7ddf980859beb6ea5', name: "footer", slot: "footer" })));
    }
    static get watchers() { return {
        "open": [{
                "syncOpen": 0
            }]
    }; }
};
__decorate$2([
    OverflowAdd()
], IrDialog.prototype, "emitDialogShow", null);
__decorate$2([
    OverflowRelease()
], IrDialog.prototype, "emitDialogHide", null);
IrDialog.style = irDialogCss();

const irDrawerCss = () => `.ir__drawer{--size:var(--ir-drawer-width, 40rem);text-align:start !important}.ir__drawer::part(header){border-bottom:1px solid var(--wa-color-surface-border);padding-bottom:calc(var(--spacing) / 2);color:var(--wa-color-text-normal);background-color:var(--ir-drawer-background-color, var(--wa-color-surface-default))}.ir__drawer::part(title){text-align:start}.ir__drawer::part(body){background-color:var(--ir-drawer-background-color, var(--wa-color-surface-default));padding:0;padding-inline-start:var(--ir-drawer-padding-inline-start, var(--ir-drawer-padding-left, var(--spacing)));padding-inline-end:var(--ir-drawer-padding-inline-end, var(--ir-drawer-padding-right, var(--spacing)));padding-top:var(--ir-drawer-padding-top, var(--spacing));padding-bottom:var(--ir-drawer-padding-bottom, var(--spacing))}.ir__drawer::part(footer){background-color:var(--ir-drawer-background-color, var(--wa-color-surface-default));padding-top:calc(var(--spacing) / 2);border-top:1px solid var(--wa-color-surface-border)}.ir__drawer-footer{display:flex;align-items:center;gap:1rem;width:100%}.ir__drawer-footer>*{flex:1 1 0%}.drawer__loader-container{display:flex;flex-direction:column;justify-content:center;align-items:center;height:100%;width:100%}`;

var __decorate$1 = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function")
        r = Reflect.decorate(decorators, target, key, desc);
    else
        for (var i = decorators.length - 1; i >= 0; i--)
            if (d = decorators[i])
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
const SLOT_NAMES = ['label', 'header-actions', 'footer'];
const IrDrawer = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.drawerShow = index.createEvent(this, "drawerShow", 7);
        this.drawerHide = index.createEvent(this, "drawerHide", 7);
    }
    get el() { return index.getElement(this); }
    /**
     * Indicates whether or not the drawer is open. Toggle this attribute to show and hide the drawer.
     * It goes back to `false` by itself when the user dismisses the drawer.
     */
    open;
    /**
     * The drawer's label as displayed in the header. You should always include a relevant label, as it is required for
     * proper accessibility. If you need to display HTML, use the `label` slot instead.
     */
    label;
    /** The direction from which the drawer will open. */
    placement = 'end';
    /** Disables the header. This will also remove the default close button. */
    withoutHeader;
    /** When enabled, the drawer will be closed when the user clicks outside of it. */
    lightDismiss = true;
    slotStateVersion = 0; // Trigger re-renders when slots change
    /** Emitted when the drawer opens. */
    drawerShow;
    /** Emitted once each time the drawer is requesting to close. Calling event.preventDefault() will prevent the drawer from closing. You can inspect event.detail.source to see which element caused the drawer to close. If the source is the drawer element itself, the user has pressed Escape or the drawer has been closed programmatically. Avoid using this unless closing the drawer will result in destructive behavior such as data loss. */
    drawerHide;
    slotManager;
    drawerRef;
    /** True from the moment `wa-drawer` requests to close until the close animation is over. */
    isClosing = false;
    // Slots are tracked per connection, so a drawer that is moved in the DOM keeps working.
    connectedCallback() {
        this.slotManager = new slot.SlotManager(this.el, SLOT_NAMES, () => this.slotStateVersion++, { shallow: true });
        this.slotManager.initialize();
        this.slotManager.setupListeners();
        this.slotStateVersion++;
    }
    disconnectedCallback() {
        this.slotManager.destroy();
        this.isClosing = false;
    }
    /**
     * Pushes `open` to the native drawer by hand instead of through JSX. `wa-drawer` changes its own `open`, which a
     * virtual DOM diff cannot see, and setting it to `false` while it is closing makes it request the close again.
     */
    syncOpen() {
        if (this.drawerRef && !this.isClosing) {
            this.drawerRef.open = !!this.open;
        }
    }
    setDrawerRef = (el) => {
        this.drawerRef = el;
        this.syncOpen();
    };
    /** Components inside the drawer (selects, tooltips, dialogs) emit the same bubbling `wa-*` events. */
    isOwnEvent(e) {
        return e.target === e.currentTarget;
    }
    handleWaShow = (e) => {
        if (this.isOwnEvent(e)) {
            this.emitDrawerShow(e);
        }
    };
    handleWaHide = (e) => {
        if (this.isOwnEvent(e)) {
            this.emitDrawerHide(e);
        }
    };
    handleWaAfterShow = (e) => {
        if (this.isOwnEvent(e)) {
            focusAutofocusField(this.el, this.drawerRef);
        }
    };
    // Left to bubble: ir-toast-provider listens to `wa-after-hide` to move toasts out of the closed drawer.
    handleWaAfterHide = async (e) => {
        if (!this.isOwnEvent(e)) {
            return;
        }
        // Lets wa-drawer settle on closed first, otherwise it would not notice being reopened.
        await this.drawerRef?.updateComplete;
        this.isClosing = false;
        this.syncOpen();
    };
    emitDrawerShow(e) {
        e.stopImmediatePropagation();
        this.drawerShow.emit();
    }
    emitDrawerHide(e) {
        e.stopImmediatePropagation();
        // A second click on a close button during the animation requests the close again.
        if (this.isClosing) {
            return;
        }
        // Set before emitting, so a listener that turns `open` off does not request the close again either.
        this.isClosing = true;
        if (this.drawerHide.emit(e.detail).defaultPrevented) {
            e.preventDefault();
            this.isClosing = false;
            this.open = true;
            return;
        }
        this.open = false;
    }
    render() {
        return (index.h("wa-drawer", { key: '2f702f52994a0026f900ccdb717655fc28149528', ref: this.setDrawerRef, "onwa-show": this.handleWaShow, "onwa-hide": this.handleWaHide, "onwa-after-show": this.handleWaAfterShow, "onwa-after-hide": this.handleWaAfterHide, class: "ir__drawer", label: this.label ?? '', placement: this.placement, withoutHeader: this.withoutHeader, lightDismiss: this.lightDismiss, exportparts: "dialog, header, header-actions, title, close-button, close-button__base, body, footer" }, this.slotManager.hasSlot('header-actions') && index.h("slot", { key: '50fbba45049b86be964480401cdbb0e7d7887130', name: "header-actions", slot: "header-actions" }), this.slotManager.hasSlot('label') && index.h("slot", { key: '6cbfd50cc5a2f48d0950a9be7a94599c0a05f920', name: "label", slot: "label" }), index.h("slot", { key: '81b1b4d96fdc289b2038865b40a36b2bb66e08c5' }), this.slotManager.hasSlot('footer') && index.h("slot", { key: '7b04084ebe98ec53956c6bf4547a0b2469bc7416', name: "footer", slot: "footer" })));
    }
    static get watchers() { return {
        "open": [{
                "syncOpen": 0
            }]
    }; }
};
__decorate$1([
    OverflowAdd()
], IrDrawer.prototype, "emitDrawerShow", null);
__decorate$1([
    OverflowRelease()
], IrDrawer.prototype, "emitDrawerHide", null);
IrDrawer.style = irDrawerCss();

const irEditableCellCss = () => `wa-select::part(listbox){box-sizing:border-box;width:max-content;min-width:100%;max-width:20rem;max-height:min(300px, var(--auto-size-available-height, 300px))}wa-option,wa-option::part(label){white-space:normal}:host{--cell-padding-block:0.375rem;--cell-padding-inline:0.5rem;--cell-editor-min-width:8rem;display:block;position:relative}:host([hidden]){display:none}.display{display:block;box-sizing:content-box;width:100%;min-width:2rem;min-height:1.5em;margin:calc(-1 * var(--cell-padding-block)) calc(-1 * var(--cell-padding-inline));padding:var(--cell-padding-block) var(--cell-padding-inline);border:0;border-radius:var(--wa-border-radius-s);background:none;color:inherit;font:inherit;text-align:inherit;cursor:pointer}.display--text{cursor:text}.display:hover{box-shadow:inset 0 0 0 1px var(--wa-color-neutral-border-normal)}.display:focus-visible{outline:var(--wa-focus-ring);outline-offset:-2px}.display--covered{visibility:hidden}.editor{position:absolute;z-index:1;inset-block-start:50%;inset-inline-start:calc(-1 * var(--cell-padding-inline));width:calc(100% + 2 * var(--cell-padding-inline));min-width:var(--cell-editor-min-width);transform:translateY(-50%);font-weight:var(--wa-font-weight-normal);outline:none}.editor>::part(label),.editor>::part(form-control-label){position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0, 0, 0, 0);white-space:nowrap;border:0}`;

const TEXT_EDITOR = inputEditor();
/** Events of the controls that a table, drawer or dialog around the cell would take for its own. */
const PRIVATE_EVENTS = ['input', 'change', 'text-change', 'input-blur', 'wa-show', 'wa-after-show', 'wa-hide', 'wa-after-hide', 'wa-clear', 'dateChanged'];
const IrEditableCell = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.cellCommit = index.createEvent(this, "cellCommit", 3);
        if (hostRef.$hostElement$["s-ei"]) {
            this.internals = hostRef.$hostElement$["s-ei"];
        }
        else {
            this.internals = hostRef.$hostElement$.attachInternals();
            hostRef.$hostElement$["s-ei"] = this.internals;
        }
    }
    get el() { return index.getElement(this); }
    internals;
    /** Name of the field, usually the column header. */
    label;
    /** The value to edit, as text. */
    value = '';
    /** The control the cell turns into: `inputEditor()`, `selectEditor()`, `dateEditor()` or your own. A text field by default. */
    editor = TEXT_EDITOR;
    /** Whether a value can be committed. One that cannot stays open and is marked invalid. */
    validate;
    isEditing = false;
    isInvalid = false;
    /** Until the control has the focus, the cell keeps it, along with what is typed. */
    isEditorFocused = false;
    /** The new value, trimmed. Not emitted when nothing changed. */
    cellCommit;
    draft = '';
    typed = '';
    caret = 'all';
    displayRef;
    editorRef;
    /** What takes focus after the next render. */
    pendingFocus = null;
    /** Opens the cell, or returns to it if its value was refused. */
    async edit() {
        if (this.isEditing)
            this.focusEditor();
        else
            this.open('all');
    }
    /** Tables hand over a new `validate` and `editor` on every render. A closed cell shows neither. */
    componentShouldUpdate(next, previous, prop) {
        if (prop === 'validate')
            return false;
        if (prop === 'editor' && !this.isEditing)
            return this.getText(next) !== this.getText(previous);
        return true;
    }
    componentDidRender() {
        this.setState('editing', this.isEditing);
        this.setState('invalid', this.isInvalid);
        this.setState('blank', !this.value);
        const target = this.pendingFocus;
        this.pendingFocus = null;
        if (target === 'display')
            this.displayRef.focus();
        if (target === 'editor')
            this.focusEditor();
    }
    change(value) {
        this.draft = value;
        this.setInvalid(false);
    }
    commit(value) {
        this.draft = value;
        this.save(true);
    }
    cancel() {
        // When a click elsewhere closed the control, the focus belongs there now.
        if (this.isEditing)
            this.close(this.el.matches(':focus-within'));
    }
    /** Listens around the open control. */
    handleEvent(event) {
        switch (event.type) {
            case 'keydown':
                if (!this.editor.keepsKey?.(event))
                    this.handleEditKey(event);
                return;
            case 'focusout':
                if (!this.editorRef.contains(event.relatedTarget))
                    this.save(false);
                return;
            default:
                event.stopPropagation();
        }
    }
    listenAround(editorRef) {
        if (!editorRef || editorRef === this.editorRef)
            return;
        this.editorRef = editorRef;
        // Captured on the way in: some controls keep the keys pressed in them to themselves.
        editorRef.addEventListener('keydown', this, { capture: true });
        editorRef.addEventListener('focusout', this);
        PRIVATE_EVENTS.forEach(type => editorRef.addEventListener(type, this));
    }
    async focusEditor() {
        const { editor } = this;
        const control = this.editorRef.firstElementChild;
        const target = editor.getTarget ? await editor.getTarget(control) : control;
        // A fast Tab may have moved on already.
        if (!target || !this.isEditing || !control.isConnected)
            return;
        if (editor.start)
            editor.start(target, this);
        else
            target.focus();
        this.typed = '';
        this.isEditorFocused = true;
    }
    getText({ getText }) {
        return getText ? getText(this.value) : this.value;
    }
    /** For styling only: a no-op where custom states are not supported. */
    setState(name, isOn) {
        const states = this.internals?.states;
        if (isOn)
            states?.add(name);
        else
            states?.delete(name);
    }
    setInvalid(isInvalid) {
        this.isInvalid = isInvalid;
        // Not left to the render: the click on Save that blurred the cell asks for it before that.
        this.el.toggleAttribute(REFUSED_EDIT, isInvalid);
    }
    setEditing(isEditing) {
        this.isEditing = isEditing;
        // For the grid, which leaves the keys of an open cell alone.
        this.el.toggleAttribute('data-editing', isEditing);
        this.setInvalid(false);
    }
    open(caret) {
        if (this.isEditing)
            return;
        this.draft = this.value ?? '';
        this.typed = '';
        this.caret = caret;
        this.pendingFocus = 'editor';
        this.isEditorFocused = false;
        this.setEditing(true);
    }
    close(returnFocus) {
        this.setEditing(false);
        this.pendingFocus = returnFocus ? 'display' : null;
    }
    /** Closes the cell, committing what changed. Returns false when the value is refused: the cell then stays open. */
    save(returnFocus) {
        // Closing removes the control, which blurs it: that must not commit a second time.
        if (!this.isEditing)
            return true;
        const value = this.draft.trim();
        const isChanged = value !== (this.value ?? '');
        if (isChanged && this.validate && !this.validate(value)) {
            this.setInvalid(true);
            return false;
        }
        this.close(returnFocus);
        if (isChanged)
            this.cellCommit.emit(value);
        return true;
    }
    /** Commits, then opens the next cell. Past either end of the table, the focus stays on this one. */
    saveAndMove(next) {
        if (!this.save(!next) || !next)
            return;
        // Focused right away, so the keys typed before its control is ready are not lost.
        focusStop(next);
        next.edit();
    }
    /** Handles the keys that end an edit. Returns whether this was one of them. */
    handleEditKey(event) {
        // Enter also accepts the word suggested by an input method, such as Japanese.
        if (!['Enter', 'Tab', 'Escape'].includes(event.key) || event.isComposing)
            return false;
        // Outside a table, Tab simply goes on to the next field, and leaving commits.
        if (event.key === 'Tab' && !this.el.closest('table'))
            return false;
        event.preventDefault();
        // Escape would also close the drawer around the table.
        event.stopPropagation();
        const step = event.shiftKey ? -1 : 1;
        if (event.key === 'Escape')
            this.close(true);
        else
            this.saveAndMove(event.key === 'Tab' ? getCellBeside(this.el, step) : getCellBelow(this.el, step));
        return true;
    }
    /** A character typed over the cell. The first one replaces the text, as it would with the text selected. */
    type(character) {
        this.typed += character;
        if (this.editor.isText)
            this.draft = this.caret === 'all' ? this.typed : this.value + this.typed;
    }
    handleDisplayKeyDown(event) {
        if (this.isEditing) {
            // The control is not ready yet, but these keys are meant for it.
            event.stopPropagation();
            if (this.editor.keepsKey?.(event))
                event.preventDefault();
            else if (!this.handleEditKey(event) && isPrintable(event)) {
                event.preventDefault();
                this.type(event.key);
            }
            return;
        }
        if (['Enter', 'F2', ' '].includes(event.key)) {
            event.preventDefault();
            this.open('all');
        }
        else if (isPrintable(event)) {
            event.preventDefault();
            this.open('all');
            this.type(event.key);
        }
    }
    render() {
        return [
            index.h("button", { key: '58f230081ce69672eefc09c4a02daf645b35e3cc', type: "button", part: "display", class: {
                    'display': true,
                    'display--text': this.editor.isText,
                    'display--covered': this.isEditing && this.isEditorFocused,
                }, "aria-label": `${this.label}: ${this.getText(this.editor) ?? ''}`, ref: el => (this.displayRef = el), onClick: () => this.open('end'), onKeyDown: event => this.handleDisplayKeyDown(event) }, index.h("slot", { key: '4fa97c1cc1f08975898025461a73835a98d2f9e5' })),
            this.isEditing && (
            // Focusable by click: otherwise clicking a plain part of the control, like a day in a calendar, would count as leaving it.
            index.h("div", { key: '97b6c5cfc4e90dc41222986588e01a94ef4f067f', part: "editor", class: "editor", tabindex: "-1", ref: el => this.listenAround(el) }, this.editor.render(this))),
        ];
    }
    static get delegatesFocus() { return true; }
};
IrEditableCell.style = irEditableCellCss();

const irEmptyStateCss = () => `:host{box-sizing:border-box !important}:host *,:host *::before,:host *::after{box-sizing:inherit !important;padding:0;margin:0}[hidden]{display:none !important}:host{display:flex;flex-direction:column;gap:var(--wa-space-m);align-items:center}::slotted([slot='icon']){font-size:2rem}.icon_container{display:flex;align-items:center;justify-content:center;width:3.5rem;height:3.5rem;border-radius:0.875rem;background:var(--wa-color-brand-fill-quiet, #eff6ff);color:var(--wa-color-brand-fill-loud, #2563eb);font-size:1.5rem;margin-bottom:0.5rem}.message{margin:0;font-size:1rem;font-weight:600;color:var(--wa-color-text-normal, #111827)}.message.--secondary{font-weight:400;color:var(--wa-color-neutral-400, #a1a1aa)}`;

const IrEmptyState = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    message;
    showIcon = true;
    render() {
        return (index.h(index.Host, { key: '10359002a4e145c6b3dd483500a9cfc78e5ac177' }, index.h("slot", { key: '7dfd65d412cbdcf9c97865643044782bb6e6ba34', name: "icon" }, this.showIcon && (index.h("div", { key: '79fc64c29888807d0fb1a316e3bab0b4a2c1169a', class: 'icon_container' }, index.h("wa-icon", { key: '6927bca67efaf9340fcd47e266eef77ceb727018', name: "ban", style: { transform: 'rotate(90deg)' } })))), index.h("p", { key: 'e3fe27a3947c8f5feaf3611c01f3e64ce6fd7cd0', part: "message", class: `message ${this.showIcon ? '' : '--secondary'}` }, this.message || t.t('Lcz_NoRecordsFound', { fallback: 'No records found' })), index.h("slot", { key: '2cfa740ee08cec89f879b33085bfb0e6373c8d94' })));
    }
};
IrEmptyState.style = irEmptyStateCss();

const irInputCss = () => `wa-input[aria-invalid='true']::part(base),wa-textarea[aria-invalid='true']::part(base),wa-time-input[aria-invalid='true']::part(base),wa-select[aria-invalid='true']::part(combobox){border-color:var(--ir-color-border-error, var(--wa-color-danger-border-loud));outline-color:var(--ir-color-border-error, var(--wa-color-danger-border-loud));border-top-width:var(--error-border-width) !important;border-inline-start-width:var(--error-border-width) !important;border-inline-end-width:var(--error-border-width) !important;border-bottom-width:var(--error-border-width) !important}wa-time-input[aria-invalid='true']:not(:focus-within)::part(base){outline-color:transparent}:host{display:block}`;

const IrInput = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.textChange = index.createEvent(this, "text-change", 7);
        this.inputBlur = index.createEvent(this, "input-blur", 7);
        this.inputFocus = index.createEvent(this, "inputFocus", 7);
        this.inputCleared = index.createEvent(this, "inputCleared", 7);
        if (hostRef.$hostElement$["s-ei"]) {
            this.internals = hostRef.$hostElement$["s-ei"];
        }
        else {
            this.internals = hostRef.$hostElement$.attachInternals();
            hostRef.$hostElement$["s-ei"] = this.internals;
        }
    }
    internals;
    get el() { return index.getElement(this); }
    /** Reflected: a form-associated element is submitted under its `name` *attribute*. */
    name;
    /** The value of the input. */
    value = '';
    /**
     * The type of input. Works the same as a native `<input>` element, but only a subset of types are supported. Defaults
     * to `text`.
     */
    type = 'text';
    /** The default value of the form control. Primarily used for resetting the form control. */
    defaultValue;
    /** The input's size. */
    size = 's';
    /** The input's visual appearance. */
    appearance;
    /** Draws a pill-style input with rounded edges. */
    pill;
    returnMaskedValue = false;
    /** The input's label. If you need to display HTML, use the `label` slot instead. */
    label;
    /** The input's hint. If you need to display HTML, use the `hint` slot instead. */
    hint;
    /** Adds a clear button when the input is not empty. */
    withClear;
    /** Placeholder text to show as a hint when the input is empty. */
    placeholder;
    /** Makes the input readonly. */
    readonly;
    /** Adds a button to toggle the password's visibility. Only applies to password types. */
    passwordToggle;
    /** Determines whether or not the password is currently visible. Only applies to password input types. */
    passwordVisible;
    /** Hides the browser's built-in increment/decrement spin buttons for number inputs. */
    withoutSpinButtons;
    /**
     * By default, form controls are associated with the nearest containing `<form>` element. This attribute allows you
     * to place the form control outside of a form and associate it with the form that has this `id`. The form must be in
     * the same document or shadow root for this to work.
     */
    form;
    /** Makes the input a required field. */
    required;
    /** A regular expression pattern to validate input against. */
    pattern;
    /** The minimum length of input that will be considered valid. */
    minlength;
    /** The maximum length of input that will be considered valid. */
    maxlength;
    /** The input's minimum value. Only applies to date and number input types. */
    min;
    /** The input's maximum value. Only applies to date and number input types. */
    max;
    /**
     * Specifies the granularity that the value must adhere to, or the special value `any` which means no stepping is
     * implied, allowing any numeric value. Only applies to date and number input types.
     */
    step;
    /** Controls whether and how text input is automatically capitalized as it is entered by the user. */
    autocapitalize;
    /** Indicates whether the browser's autocorrect feature is on or off. */
    autocorrect;
    /**
     * Specifies what permission the browser has to provide assistance in filling out form field values. Refer to
     * [this page on MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Attributes/autocomplete) for available values.
     */
    autocomplete = 'off';
    /** Indicates that the input should receive focus on page load. */
    autofocus;
    /** Used to customize the label or icon of the Enter key on virtual keyboards. */
    enterkeyhint;
    /** Enables spell checking on the input. */
    spellcheck;
    /**
     * Tells the browser what type of data will be entered by the user, allowing it to display the appropriate virtual
     * keyboard on supportive devices.
     */
    inputmode;
    /**
     * Used for SSR. Will determine if the SSRed component will have the label slot rendered on initial paint.
     */
    withLabel;
    /**
     * Used for SSR. Will determine if the SSRed component will have the hint slot rendered on initial paint.
     */
    withHint;
    /** Mask for the input field (optional) */
    mask;
    /** Disables the input. */
    disabled;
    /**
     * Custom CSS classes applied to the inner `<wa-input>` element.
     *
     * You can also target the exposed parts `::part(input)` and `::part(base)`
     * for deeper styling of the native input and container.
     */
    inputClass;
    textChange;
    inputBlur;
    inputFocus;
    inputCleared;
    isValid = true;
    slotState = new Map();
    _mask;
    /** Settles once the mask, if any, is attached. */
    maskReady;
    inputRef;
    animationFrame;
    slotObserver;
    SLOT_NAMES = ['label', 'start', 'end', 'clear-icon', 'hide-password-icon', 'show-password-icon', 'hint'];
    componentWillLoad() {
        if (this.mask === 'price' && typeof this.mask === 'string') {
            this.returnMaskedValue = true;
        }
        this.updateSlotState();
    }
    componentDidLoad() {
        if (this.disabled) {
            this.inputRef.disabled = this.disabled;
        }
        // Report the initial value too, so a prefilled field is posted without being typed into.
        this.syncFormValue(this.value);
        // track slotted prefix to compute width
        this.maskReady = this.initializeMask();
        this.setupSlotListeners();
    }
    disconnectedCallback() {
        this.destroyMask();
        this.removeSlotListeners();
    }
    handleDisabledChange(newValue, oldValue) {
        if (newValue !== oldValue) {
            this.inputRef.disabled = newValue;
        }
    }
    handleMaskPropsChange() {
        if (!this.inputRef)
            return;
        const hasMask = Boolean(this.resolveMask());
        if (!hasMask) {
            this.destroyMask();
            return;
        }
        this.rebuildMask();
    }
    handleAriaInvalidChange(e) {
        this.isValid = !JSON.parse(e);
    }
    handleValueChange(newValue, oldValue) {
        if (newValue !== oldValue) {
            this.syncFormValue(newValue);
            const text = newValue?.toString() ?? '';
            // Parents hand back the plain value they were given ("1234", shown as "1,234"). Setting it again would
            // reformat the text to "1,234.00" in the middle of typing, and lose the decimals that follow.
            if (this._mask && this.returnMaskedValue && this._mask.unmaskedValue !== text) {
                this._mask.value = text;
                this._mask.updateValue();
            }
        }
    }
    handleInput = (nextValue) => {
        if (!this.mask && this.isNumericField()) {
            const normalized = number.normalizeNumericInput(nextValue);
            if (normalized !== nextValue && this.inputRef) {
                // Rewrite the field directly: if the Latin value equals the current one, no re-render would fix the display.
                this.inputRef.value = normalized;
            }
            nextValue = normalized;
        }
        if (nextValue === this.value) {
            return;
        }
        if (!this.mask) {
            this.value = nextValue ?? '';
        }
        this.syncFormValue(nextValue);
        this.textChange.emit(nextValue ?? '');
    };
    /** Keeps the value submitted with the owning `<form>` in step with what the field holds. */
    syncFormValue(value) {
        this.internals?.setFormValue?.(value ?? '');
    }
    /** Unmasked phone/number fields get Latin digits too; free-text fields are left as typed. */
    isNumericField() {
        return ['tel', 'number'].includes(this.type) || ['tel', 'numeric', 'decimal'].includes(this.inputmode);
    }
    async initializeMask() {
        if (!this.inputRef)
            return;
        const maskOpts = this.buildMaskOptions();
        if (!maskOpts)
            return;
        await customElements.whenDefined('wa-input'); // optional, but explicit
        await this.inputRef.updateComplete;
        const nativeInput = this.inputRef.input;
        if (!nativeInput)
            return;
        this._mask = index$2.IMask(nativeInput, maskOpts);
        if (this.value) {
            if (this.returnMaskedValue) {
                this._mask.unmaskedValue = this.value;
            }
            else {
                this._mask.value = this.value;
            }
        }
        this._mask.on('accept', () => {
            const isEmpty = this.inputRef.value.trim() === '' || this._mask.unmaskedValue === '';
            const value = isEmpty ? '' : this.returnMaskedValue ? this._mask.unmaskedValue : this._mask.value;
            // wa-input read the field before the mask corrected it, and would put that text back on its next render.
            this.inputRef.value = nativeInput.value;
            this.handleInput(value);
        });
    }
    setupSlotListeners() {
        // Listen to slotchange events on the host element
        this.el.addEventListener('slotchange', this.handleSlotChange);
        // Also use MutationObserver as a fallback for browsers that don't fire slotchange reliably
        this.slotObserver = new MutationObserver(this.handleSlotChange);
        this.slotObserver.observe(this.el, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['slot'],
        });
    }
    removeSlotListeners() {
        this.el.removeEventListener('slotchange', this.handleSlotChange);
        this.slotObserver?.disconnect();
    }
    handleSlotChange = () => {
        this.updateSlotState();
    };
    updateSlotState() {
        const newState = new Map();
        this.SLOT_NAMES.forEach(name => {
            newState.set(name, this.hasSlot(name));
        });
        this.slotState = newState;
    }
    rebuildMask() {
        this.destroyMask();
        this.maskReady = this.initializeMask();
    }
    destroyMask() {
        this._mask?.destroy();
        this._mask = undefined;
        this.clearAnimationFrame();
    }
    clearAnimationFrame() {
        if (this.animationFrame) {
            cancelAnimationFrame(this.animationFrame);
            this.animationFrame = undefined;
        }
    }
    buildMaskOptions() {
        const resolvedMask = this.resolveMask();
        if (!resolvedMask)
            return;
        const maskOpts = typeof resolvedMask === 'object' && resolvedMask !== null && !Array.isArray(resolvedMask) ? { ...resolvedMask } : { mask: resolvedMask };
        if (this.min !== undefined) {
            maskOpts.min = this.min;
        }
        if (this.max !== undefined) {
            maskOpts.max = this.max;
        }
        return masks.withLatinDigits(maskOpts);
    }
    resolveMask() {
        if (!this.mask)
            return;
        if (typeof this.mask === 'string') {
            return masks.masks[this.mask];
        }
        return this.mask;
    }
    handleChange = (e) => {
        e.stopImmediatePropagation();
        e.stopPropagation();
        if (!this.mask)
            this.handleInput(e.target.value);
    };
    handleClear = (e) => {
        e.stopImmediatePropagation();
        e.stopPropagation();
        this.inputCleared.emit();
        if (this._mask) {
            this._mask.value = '';
        }
        this.handleInput('');
    };
    handleBlur = (e) => {
        e.stopImmediatePropagation();
        e.stopPropagation();
        this.inputBlur.emit();
    };
    handleFocus = (e) => {
        e.stopImmediatePropagation();
        e.stopPropagation();
        this.inputFocus.emit();
    };
    hasSlot(name) {
        return !!this.el.querySelector(`[slot="${name}"]`);
    }
    async focusInput() {
        this.inputRef?.focus();
    }
    async blurInput() {
        this.inputRef?.blur();
    }
    /**
     * Returns the native `<input>` element nested inside `wa-input`.
     * Needed by composite controls (e.g. `ir-autocomplete`) to wire ARIA
     * combobox attributes and element reflection onto the real input.
     */
    async getNativeInput() {
        if (!this.inputRef)
            return undefined;
        await this.inputRef.updateComplete;
        await this.maskReady;
        return this.inputRef.input;
    }
    render() {
        let displayValue = this.value;
        if (this._mask && this.returnMaskedValue) {
            // IMask holds the formatted string (e.g., "1,000.00")
            // this.value holds the raw number (e.g., "1000")
            // We must pass "1,000.00" to wa-input to avoid the overwrite warning
            displayValue = this._mask.value;
        }
        return (index.h(index.Host, { key: '69bf191a8c4fb727e9d8b601fe920f1b4a1c4d0a' }, index.h("wa-input", { key: 'e2330415b1a688b4d16dd994ff9ab2d34ebf664a', part: "wa-input", type: this.type, name: this.name, value: displayValue, ref: el => (this.inputRef = el), defaultValue: this.defaultValue, size: this.size, appearance: this.appearance, pill: this.pill, "aria-invalid": String(!this.isValid), label: this.label, hint: this.hint, withClear: this.withClear, placeholder: this.placeholder, readonly: this.readonly, passwordToggle: this.passwordToggle, passwordVisible: this.passwordVisible, withoutSpinButtons: this.withoutSpinButtons, form: this.form, required: this.required, pattern: this.pattern, minlength: this.minlength, maxlength: this.maxlength, min: this.min, max: this.max, step: this.step, class: this.inputClass, autocapitalize: this.autocapitalize, autocorrect: this.autocorrect, autocomplete: this.autocomplete, autofocus: this.autofocus, enterkeyhint: this.enterkeyhint, spellcheck: this.spellcheck, inputmode: this.inputmode, withLabel: this.withLabel, withHint: this.withHint, oninput: this.handleChange, "onwa-clear": this.handleClear, onblur: this.handleBlur, onfocus: this.handleFocus, exportparts: "base, hint, label, input, start, end, clear-button, password-toggle-button" }, this.slotState.get('label') && index.h("slot", { key: '3c4a75cbccb5d27700cd0a02a76ffebc8389536c', name: "label", slot: "label" }), this.slotState.get('start') && index.h("slot", { key: '09c4bcbcb776a44337a7f12bc296738ef8c16e5c', name: "start", slot: "start" }), this.slotState.get('end') && index.h("slot", { key: '611621572502d021fc1f449c1e96be0a92e96435', name: "end", slot: "end" }), this.slotState.get('clear-icon') && index.h("slot", { key: '19b87df9d7fdc869355773b6d2a23caabbabfa0b', name: "clear-icon", slot: "clear-icon" }), this.slotState.get('hide-password-icon') && index.h("slot", { key: '2de53b4fa9df91814d873e84847f760d4ebc7deb', name: "hide-password-icon", slot: "hide-password-icon" }), this.slotState.get('show-password-icon') && index.h("slot", { key: 'ac50cd00db52f631f7a1d57cb4b55ed88eb133ae', name: "show-password-icon", slot: "show-password-icon" }), this.slotState.get('hint') && index.h("slot", { key: 'c07c09db4d2a080ca76e2a4aa9f779a10719617d', name: "hint", slot: "hint" }))));
    }
    static get formAssociated() { return true; }
    static get watchers() { return {
        "disabled": [{
                "handleDisabledChange": 0
            }],
        "mask": [{
                "handleMaskPropsChange": 0
            }],
        "min": [{
                "handleMaskPropsChange": 0
            }],
        "max": [{
                "handleMaskPropsChange": 0
            }],
        "aria-invalid": [{
                "handleAriaInvalidChange": 0
            }],
        "value": [{
                "handleValueChange": 0
            }]
    }; }
};
IrInput.style = irInputCss();

const irInterceptorCss = () => `.page-loader.sc-ir-interceptor{width:1.25rem;height:1.25rem;border:2.5px solid #3f3f3f;border-bottom-color:transparent;border-radius:50%;display:inline-block;box-sizing:border-box;animation:rotation 1s linear infinite}.loaderContainer.sc-ir-interceptor{padding:20px;display:flex;align-items:center;justify-content:center;border-radius:5px}.loadingScreenContainer.sc-ir-interceptor{position:fixed;top:0;inset-inline-start:0;height:100vh;width:100vw;z-index:100000;background:var(--ir-color-loader, rgba(255, 255, 255, 0.2));backdrop-filter:blur(5px);pointer-events:all;display:flex;align-items:center;justify-content:center}@keyframes rotation{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}`;

/**
 * Errors some interceptor has already handled. Every `ir-interceptor` on the page registers
 * on the shared axios instance, so one failure passes through each instance's reject handler
 * in turn; this keeps it to a single toast however many instances are mounted.
 */
const handledErrors = new WeakSet();
/** The interceptors on the page, oldest first. */
const connectedInterceptors = [];
const IrInterceptor = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.toast = index.createEvent(this, "toast", 7);
    }
    get el() { return index.getElement(this); }
    /**
     * List of endpoint paths that should trigger loader logic and OTP handling.
     */
    handledEndpoints = ['/Get_Exposed_Calendar', '/Get_Exposed_Calendar_V4', '/ReAllocate_Exposed_Room', '/Get_Exposed_Bookings', '/UnBlock_Exposed_Unit'];
    /**
     * List of endpoints for which to suppress toast messages.
     */
    suppressToastEndpoints = [];
    /**
     * Indicates whether the loader is visible.
     */
    isShown = false;
    /**
     * Global loading indicator toggle.
     */
    isLoading = false;
    /**
     * Indicates if the intercepted request involves unassigned units.
     */
    isUnassignedUnit = false;
    /**
     * Count of `/Get_Exposed_Calendar` calls in progress.
     */
    endpointsCount = 0;
    /**
     * Identifier of the endpoint that manually disabled page loader.
     */
    isPageLoadingStopped = null;
    /**
     * Controls visibility of the OTP modal.
     */
    showModal;
    /**
     * Request path (used in OTP handling).
     */
    requestUrl;
    /**
     * The OTP endpoint path.
     */
    baseOTPUrl;
    /**
     * Email for OTP prompt.
     */
    email;
    /**
     * Emits a toast notification (`type`, `title`, `description`, `position`).
     */
    toast;
    otpModal;
    pendingConfig;
    pendingResolve;
    pendingReject;
    response;
    detachFromAxios;
    handleStopPageLoading(e) {
        this.isLoading = false;
        this.isPageLoadingStopped = e.detail;
    }
    connectedCallback() {
        connectedInterceptors.push(this);
        pageServices_store.connectPageService('interceptor', this.el);
        this.setupAxiosInterceptors();
    }
    disconnectedCallback() {
        this.detachFromAxios?.();
        connectedInterceptors.splice(connectedInterceptors.indexOf(this), 1);
        pageServices_store.disconnectPageService('interceptor', this.el);
    }
    /**
     * Sets up Axios request and response interceptors, until the component is removed.
     */
    setupAxiosInterceptors() {
        languageInjector.installLanguageInjector(() => locale_controller.LocaleController.language);
        const request = axios.axios.interceptors.request.use(this.handleRequest.bind(this), this.handleError.bind(this));
        const response = axios.axios.interceptors.response.use((res) => this.responder?.handleResponse(res) ?? res, (error) => this.responder?.handleError(error) ?? Promise.reject(error));
        this.detachFromAxios = () => {
            axios.axios.interceptors.request.eject(request);
            axios.axios.interceptors.response.eject(response);
        };
    }
    /**
     * Who handles a response: this interceptor or, when it was removed while the request was on its way, the one that took
     * over. A removed interceptor can't: nobody would see its toast or its OTP modal.
     */
    get responder() {
        return connectedInterceptors.includes(this) ? this : connectedInterceptors[connectedInterceptors.length - 1];
    }
    getLastPathSegment(url) {
        return `/${new URL(url, 'http://dummy.local').pathname.split('/').filter(Boolean).pop()}`;
    }
    /**
     * Removes query params from URL for consistent endpoint matching.
     */
    extractEndpoint(url) {
        return this.getLastPathSegment(url.split('?')[0]);
    }
    /**
     * Returns true if the given endpoint is listed as "handled".
     */
    isHandledEndpoint(url) {
        return this.handledEndpoints.includes(url);
    }
    /**
     * Handles outbound Axios requests.
     * - Triggers global loader for certain endpoints
     * - Tracks `/Get_Exposed_Calendar` calls separately
     */
    handleRequest(config) {
        const extractedUrl = this.extractEndpoint(config.url);
        irInterceptor_store.interceptor_requests[extractedUrl] = 'pending';
        config.params = config.params || {};
        // if (this.ticket) {
        //   config.params.Ticket = this.ticket;
        // }
        if (this.isHandledEndpoint(extractedUrl) && this.isPageLoadingStopped !== extractedUrl) {
            if (!extractedUrl.includes('/Get_Exposed_Calendar')) {
                this.isLoading = true;
            }
            else {
                if (this.endpointsCount > 0) {
                    this.isLoading = true;
                }
            }
        }
        if (extractedUrl.includes('/Get_Exposed_Calendar')) {
            this.endpointsCount = this.endpointsCount + 1;
        }
        return config;
    }
    /**
     * Handles inbound Axios responses:
     * - Resets loader
     * - Handles OTP flows and exception messages
     */
    async handleResponse(response) {
        const extractedUrl = this.extractEndpoint(response.config.url);
        if (this.isHandledEndpoint(extractedUrl)) {
            this.isLoading = false;
            this.isPageLoadingStopped = null;
        }
        irInterceptor_store.interceptor_requests[extractedUrl] = 'done';
        if (extractedUrl === '/Validate_Exposed_OTP') {
            return response;
        }
        if (response.data.ExceptionCode === 'OTP') {
            return this.handleOtpResponse({ response, extractedUrl });
        }
        if (response.data.ExceptionMsg?.trim()) {
            this.handleResponseExceptions({ response, extractedUrl });
        }
        return response;
    }
    /**
     * Handles and throws known API exception messages.
     */
    handleResponseExceptions({ response, extractedUrl }) {
        // Called for its toast only; the error thrown below is the one the caller gets.
        this.handleError(response.data.ExceptionMsg, extractedUrl, response.data.ExceptionCode).catch(() => { });
        const error = new InterceptorError.InterceptorError(response.data.ExceptionMsg, response.data.ExceptionCode);
        handledErrors.add(error);
        throw error;
    }
    /**
     * Handles OTP-required API responses:
     * - Shows OTP modal
     * - Stores request context
     * - Defers resolution to OTP modal
     */
    handleOtpResponse({ extractedUrl, response }) {
        this.showModal = true;
        this.email = response.data.ExceptionMsg;
        const name = extractedUrl.slice(1);
        this.baseOTPUrl = name;
        if (name === 'Check_OTP_Necessity') {
            let methodName;
            try {
                const body = typeof response.config.data === 'string' ? JSON.parse(response.config.data) : response.config.data;
                methodName = body.METHOD_NAME;
            }
            catch (e) {
                console.error('Failed to parse request body for METHOD_NAME', e);
                methodName = name; // fallback
            }
            this.requestUrl = methodName;
        }
        else {
            this.requestUrl = name;
        }
        this.pendingConfig = response.config;
        this.response = response;
        return new Promise((resolve, reject) => {
            this.pendingResolve = resolve;
            this.pendingReject = reject;
            setTimeout(() => {
                this.otpModal?.openModal();
            }, 10);
        });
    }
    /**
     * Displays error toasts unless the endpoint is configured to suppress them.
     *
     * Also bound as the axios reject handler, where `error` is an error object rather than the
     * API's (already localized) `ExceptionMsg` — those get a generic localized title instead of
     * their English `toString()`.
     */
    handleError(error, url, code) {
        // Already toasted (or deliberately suppressed) by another ir-interceptor's handler.
        if (typeof error === 'object' && error !== null) {
            if (handledErrors.has(error)) {
                return Promise.reject(error);
            }
            handledErrors.add(error);
        }
        const shouldSuppressToast = this.suppressToastEndpoints.includes(url);
        if (!shouldSuppressToast || (shouldSuppressToast && !code)) {
            this.toast.emit({
                type: 'error',
                title: typeof error === 'string' && error.trim() ? error : t.t('Lcz_SomethingWentWrong', { fallback: 'Something went wrong' }),
                description: '',
                position: 'top-right',
            });
        }
        return Promise.reject(error);
    }
    /**
     * Handles the OTP modal completion.
     * Retries the request or cancels based on user action.
     */
    async handleOtpFinished(ev) {
        if (!this.pendingConfig || !this.pendingResolve || !this.pendingReject) {
            return;
        }
        const { otp, type } = ev.detail;
        if (type === 'cancel') {
            const cancelResp = {
                config: this.pendingConfig,
                data: { cancelled: true, baseOTPUrl: this.baseOTPUrl },
                status: 0,
                statusText: 'OTP Cancelled',
                headers: {},
                request: {},
            };
            this.pendingResolve(cancelResp);
        }
        else if (type === 'success') {
            if (!otp) {
                this.pendingReject(new Error('OTP cancelled by user'));
            }
            else if (this.baseOTPUrl === 'Check_OTP_Necessity') {
                // don't resend, just resolve with the original response
                this.pendingResolve(this.response);
            }
            else {
                try {
                    const retryConfig = {
                        ...this.pendingConfig,
                        data: typeof this.pendingConfig.data === 'string' ? JSON.parse(this.pendingConfig.data) : this.pendingConfig.data || {},
                    };
                    const resp = await axios.axios.request(retryConfig);
                    this.pendingResolve(resp);
                }
                catch (err) {
                    this.pendingReject(err);
                }
            }
        }
        // common clean-up
        this.pendingConfig = undefined;
        this.pendingResolve = undefined;
        this.pendingReject = undefined;
        this.showModal = false;
        this.baseOTPUrl = null;
    }
    render() {
        return (index.h(index.Host, { key: '14632ee2684d7c4d43bcd3e22dfa9e76f5fd33f8' }, this.isLoading && !this.isPageLoadingStopped && (index.h("div", { key: 'b43f0fccb486cd879fae740413300720b3a71b8f', class: "loadingScreenContainer" }, index.h("div", { key: 'cd6d1048cc798b116679fd24418aa553e9e516f0', class: "loaderContainer" }, index.h("wa-spinner", { key: '8acedacb3058372c4f7fbf7370a80fdd27f94b47', style: { 'fontSize': '2.5rem', '--track-width': '3.5px' } })))), this.showModal && (index.h("ir-otp-modal", { key: '1fea71ccfb9b4b26f5a6e81bb68380bd5c49fc3a', email: this.email, baseOTPUrl: this.baseOTPUrl, requestUrl: this.requestUrl, ref: el => (this.otpModal = el), onOtpFinished: this.handleOtpFinished.bind(this) }))));
    }
};
IrInterceptor.style = irInterceptorCss();

const irLoadingScreenCss = () => `.loader__container.sc-ir-loading-screen{position:fixed;z-index:1000;inset:0;display:flex;align-items:center;justify-content:center;background:var(--wa-color-surface-default, white);margin:0 !important;padding:0 !important;box-sizing:border-box}.loader.sc-ir-loading-screen{width:1.25rem;height:1.25rem;border:2.5px solid #3f3f3f;border-bottom-color:transparent;border-radius:50%;display:inline-block;box-sizing:border-box;animation:rotation 1s linear infinite}.loaderContainer.sc-ir-loading-screen{position:absolute;z-index:100001;padding:20px;top:50%;left:50%;transform:translate(-50%, -50%);background:var(--wa-color-surface-default, white);display:flex;align-items:center;justify-content:center;gap:20px;border-radius:5px}@keyframes rotation{0%{transform:rotate(0deg)}100%{transform:rotate(360deg)}}`;

const IrLoadingScreen = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    message = '';
    render() {
        return (index.h("div", { key: '89398b4796e454e857cd2bd888fd873aa2c8b008', class: "loader__container", "data-testid": "loading-screen" }, index.h("wa-spinner", { key: 'dc3ee1382379492b358b4e58709414bfe3ff15a1', style: { 'fontSize': '2.5rem', '--track-width': '3.5px' } })));
    }
};
IrLoadingScreen.style = irLoadingScreenCss();

const irMarketplaceLinkDialogCss = () => `wa-select.sc-ir-marketplace-link-dialog::part(listbox),wa-select.sc-ir-marketplace-link-dialog [part~="listbox"]{box-sizing:border-box;width:max-content;min-width:100%;max-width:20rem;max-height:min(300px, var(--auto-size-available-height, 300px))}wa-option.sc-ir-marketplace-link-dialog,wa-option.sc-ir-marketplace-link-dialog::part(label),wa-option.sc-ir-marketplace-link-dialog [part~="label"]{white-space:normal}.sc-ir-marketplace-link-dialog-h{display:block}.marketplace-link__form.sc-ir-marketplace-link-dialog{display:flex;flex-direction:column;gap:1rem}.ir-dialog__footer.sc-ir-marketplace-link-dialog{display:flex;align-items:center;justify-content:flex-end;gap:1rem;width:100%}`;

/** Select value for "create one instead of picking". */
const NEW_MARKETPLACE = 'new';
const IrMarketplaceLinkDialog = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.marketplaceChosen = index.createEvent(this, "marketplaceChosen", 7);
        this.marketplaceDialogClose = index.createEvent(this, "marketplaceDialogClose", 7);
    }
    open = false;
    /** Marketplaces the country is not linked to yet. */
    available = [];
    selection = '';
    name = '';
    /** The name of the marketplace to link. Whoever listens decides whether it already exists. */
    marketplaceChosen;
    marketplaceDialogClose;
    formId = `marketplace-form__id-${v4.v4()}`;
    handleOpenChange() {
        this.selection = '';
        this.name = '';
    }
    submit() {
        const chosen = this.selection === NEW_MARKETPLACE ? this.name : this.available.find(marketplace => marketplace.id.toString() === this.selection)?.name;
        const result = MarketplaceSchema.shape.name.safeParse(chosen);
        if (result.success)
            this.marketplaceChosen.emit(result.data);
    }
    render() {
        return (index.h(index.Host, { key: 'f50e6e60253273025cbf399097989c7c3d3fce86', "data-testid": "marketplace-link-dialog" }, index.h("ir-dialog", { key: 'eb88a73a5943ae00ce636c0220ff52b9f5d4e237', label: t.t('Lcz_LinkMarketplace', { fallback: 'Link marketplace' }), open: this.open, lightDismiss: false, onIrDialogHide: e => {
                e.stopPropagation();
                this.marketplaceDialogClose.emit();
            } }, this.open && (index.h("form", { key: '9e8f17b24d73a5f8b3c05110d829b8e6048d93b4', id: this.formId, class: "marketplace-link__form", onSubmit: e => {
                e.preventDefault();
                this.submit();
            } }, index.h("ir-validator", { key: '3597d62bd04fbadae7453779307cd8e2a75d1a31', schema: MarketplaceSchema.shape.name, value: this.selection, valueEvent: "" }, index.h("wa-select", { key: '6eccf201ac9010969e32b9cbe0072031cd476c45', size: "s", label: t.t('Lcz_Marketplace', { fallback: 'Marketplace' }), value: this.selection, defaultValue: this.selection, onchange: e => (this.selection = e.target.value) }, this.available.map(marketplace => (index.h("wa-option", { key: marketplace.id, value: marketplace.id.toString() }, marketplace.name))), index.h("wa-option", { key: 'bf4e65e3017d4c601a07d56704e4cf3a1c07fce1', value: NEW_MARKETPLACE }, t.t('Lcz_NewMarketplace', { fallback: 'New marketplace' })))), this.selection === NEW_MARKETPLACE && (index.h("ir-validator", { key: '24ad5a692e3d8bc7badad75b5bd200bb49bc490d', schema: MarketplaceSchema.shape.name, value: this.name, valueEvent: "text-change input input-change" }, index.h("ir-input", { key: '78305f46d7cf013e472963d8d934502f4e54b662', label: t.t('Lcz_Name', { fallback: 'Name' }), value: this.name, "onText-change": (e) => (this.name = e.detail) }))))), index.h("div", { key: '9ffdc72ef8a66278d576c1117eed206599f3e24a', slot: "footer", class: "ir-dialog__footer" }, index.h("ir-custom-button", { key: 'b7884d1b3dfebc0994c21927e267648c6bb7df46', size: "m", "data-dialog": "close", appearance: "filled", variant: "neutral" }, t.t('Lcz_Cancel', { fallback: 'Cancel' })), index.h("ir-custom-button", { key: '813361abd4e4bce5a7703da15c224bd20d2a6688', size: "m", type: "submit", form: this.formId, appearance: "accent", variant: "brand" }, t.t('Lcz_Link', { fallback: 'Link' }))))));
    }
    static get watchers() { return {
        "open": [{
                "handleOpenChange": 0
            }]
    }; }
};
IrMarketplaceLinkDialog.style = irMarketplaceLinkDialogCss();

const irOtpCss = () => `.otp-input-wrapper{display:flex;gap:0.5rem;justify-content:space-evenly}.otp-digit{--otp-size:3rem;width:var(--otp-size) !important;height:var(--otp-size) !important;padding:0 !important;font-size:24px !important;font-weight:500 !important;text-align:center !important;padding:0 var(--wa-form-control-padding-inline) !important;color:var(--wa-form-control-value-color) !important;font-size:var(--wa-form-control-value-size) !important;font-family:inherit !important;font-weight:var(--wa-form-control-value-font-weight) !important;line-height:var(--wa-form-control-value-line-height) !important;vertical-align:middle !important;background-color:var(--wa-form-control-background-color) !important;border-color:var(--wa-form-control-border-color) !important;border-style:var(--wa-form-control-border-style) !important;border-width:var(--wa-form-control-border-width) !important;border-radius:var(--wa-form-control-border-radius) !important;transition:background-color var(--wa-transition-normal),     border-color var(--wa-transition-normal),     outline-color var(--wa-transition-fast) !important;transition-timing-function:var(--wa-transition-easing) !important;outline:var(--wa-focus-ring-style) var(--wa-focus-ring-width) transparent !important;outline-offset:var(--wa-focus-ring-offset) !important;cursor:text !important;box-sizing:border-box}.otp-digit:focus-visible{outline-color:var(--wa-color-focus)}.otp-digit:disabled{opacity:0.5;cursor:not-allowed}input[type='number']::-webkit-inner-spin-button,input[type='number']::-webkit-outer-spin-button{-webkit-appearance:none;margin:0}input[type='number']{-moz-appearance:textfield}@media (max-width: 480px){.otp-digit{width:35px;height:45px;font-size:20px}.otp-input-wrapper{gap:6px}}@media (max-width: 360px){.otp-digit{width:30px;height:40px;font-size:18px}.otp-input-wrapper{gap:4px}}`;

const IrOtp = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.otpChange = index.createEvent(this, "otpChange", 7);
        this.otpComplete = index.createEvent(this, "otpComplete", 7);
    }
    /**
     * The length of the OTP code
     */
    length = 6;
    /**
     * The default OTP code
     */
    defaultValue;
    /**
     * Whether the input is disabled
     */
    disabled = false;
    /**
     * Placeholder character to display
     */
    placeholder = '';
    /**
     * Input type - can be 'text', 'password', 'number', or 'tel'
     */
    type = 'number';
    /**
     * Auto focus on the first input when component loads
     */
    autoFocus = true;
    /**
     * Whether to mask the input (show dots instead of text)
     */
    secure = false;
    /**
     * Allow only numbers (0-9) as input
     */
    numbersOnly = false;
    /**
     * Event emitted when the OTP value changes
     */
    otpChange;
    /**
     * Event emitted when the OTP is complete
     */
    otpComplete;
    /**
     * Current OTP value as an array of characters
     */
    otpValues = [];
    /**
     * Reference to input elements
     */
    inputRefs = [];
    /**
     * Initialize the component
     */
    componentWillLoad() {
        this.otpValues = Array(this.length).fill('');
        if (this.defaultValue) {
            this.setValue(this.defaultValue);
        }
    }
    /**
     * Focus the first input after component renders
     */
    componentDidLoad() {
        if (this.autoFocus && this.inputRefs[0]) {
            setTimeout(() => {
                this.inputRefs[0].focus();
            }, 0);
        }
    }
    /**
     * Watch for length changes and update the OTP values array
     */
    handleLengthChange(newLength) {
        if (newLength < 1)
            return;
        const oldLength = this.otpValues.length;
        if (newLength > oldLength) {
            // Add empty slots
            this.otpValues = [...this.otpValues, ...Array(newLength - oldLength).fill('')];
        }
        else if (newLength < oldLength) {
            // Remove extra slots
            this.otpValues = this.otpValues.slice(0, newLength);
        }
        this.emitChanges();
    }
    /**
     * Update the current OTP value at the specified index
     */
    handleInput = (event, index) => {
        const input = event.target;
        let value = input.value;
        // For number input type, restrict to digits only
        if (this.numbersOnly) {
            value = value.replace(/[^0-9]/g, '');
        }
        // Take only the last character if someone enters multiple
        if (value.length > 1) {
            value = value.slice(-1);
            input.value = value;
        }
        this.otpValues[index] = value;
        this.emitChanges();
        // Move to next input if this one is filled
        if (value && index < this.length - 1) {
            this.inputRefs[index + 1].focus();
        }
    };
    /**
     * Handle keyboard navigation
     */
    handleKeyDown = (event, index) => {
        switch (event.key) {
            case 'Backspace':
                if (!this.otpValues[index] && index > 0) {
                    // If current field is empty and backspace is pressed, go to previous field
                    this.inputRefs[index - 1].focus();
                    // Prevent default to avoid browser navigation
                    event.preventDefault();
                }
                break;
            case 'Delete':
                // Clear current input on delete
                this.otpValues[index] = '';
                this.emitChanges();
                break;
            case 'ArrowLeft':
                // Move to previous input on left arrow
                if (index > 0) {
                    this.inputRefs[index - 1].focus();
                    event.preventDefault();
                }
                break;
            case 'ArrowRight':
                // Move to next input on right arrow
                if (index < this.length - 1) {
                    this.inputRefs[index + 1].focus();
                    event.preventDefault();
                }
                break;
            case 'Home':
                // Move to first input
                this.inputRefs[0].focus();
                event.preventDefault();
                break;
            case 'End':
                // Move to last input
                this.inputRefs[this.length - 1].focus();
                event.preventDefault();
                break;
        }
    };
    /**
     * Handle paste event to populate the OTP fields
     */
    handlePaste = (event, index) => {
        event.preventDefault();
        const pastedData = event.clipboardData?.getData('text') || '';
        // If numbersOnly is enabled, filter non-number characters
        const filteredData = this.numbersOnly ? pastedData.replace(/[^0-9]/g, '') : pastedData;
        // Fill OTP values with pasted data
        for (let i = 0; i < Math.min(filteredData.length, this.length - index); i++) {
            this.otpValues[index + i] = filteredData[i];
        }
        // Update inputs with new values
        this.inputRefs.forEach((input, idx) => {
            input.value = this.otpValues[idx] || '';
        });
        // Focus on the next empty input or the last one
        const nextEmptyIndex = this.otpValues.findIndex(val => !val);
        if (nextEmptyIndex !== -1 && nextEmptyIndex < this.length) {
            this.inputRefs[nextEmptyIndex].focus();
        }
        else {
            this.inputRefs[this.length - 1].focus();
        }
        this.emitChanges();
    };
    /**
     * Focus handler to select all text when focused
     */
    handleFocus = (event) => {
        const input = event.target;
        if (input.value) {
            setTimeout(() => input.select(), 0);
        }
    };
    /**
     * Helper method to emit change events
     */
    emitChanges() {
        const otpValue = this.otpValues.join('');
        this.otpChange.emit(otpValue);
        // If all fields are filled, trigger the complete event
        if (this.otpValues.every(val => val !== '') && this.otpValues.length === this.length) {
            this.otpComplete.emit(otpValue);
        }
    }
    /**
     * Manually clear all inputs
     */
    clear() {
        this.otpValues = Array(this.length).fill('');
        this.inputRefs.forEach(input => {
            input.value = '';
        });
        this.emitChanges();
        // Focus the first input after clearing
        if (this.inputRefs[0]) {
            this.inputRefs[0].focus();
        }
    }
    /**
     * Set OTP values programmatically
     */
    setValue(value) {
        const valueArray = value.split('');
        for (let i = 0; i < this.length; i++) {
            this.otpValues[i] = i < valueArray.length ? valueArray[i] : '';
        }
        // Update the actual input elements
        this.inputRefs.forEach((input, idx) => {
            input.value = this.otpValues[idx] || '';
        });
        this.emitChanges();
    }
    render() {
        return (index.h(index.Host, { key: '50bfad0d5eda5d4277f60e8fad55819814e03309', class: "otp-input-container" }, index.h("div", { key: '549918b8a9bb03239cb97130518ed77093fddd22', class: "otp-input-wrapper" }, Array(this.length)
            .fill(null)
            .map((_, index$1) => (index.h("input", { ref: el => (this.inputRefs[index$1] = el), type: this.type, inputmode: this.numbersOnly ? 'numeric' : 'text', class: "otp-digit", maxlength: "1", placeholder: this.placeholder, disabled: this.disabled, autocomplete: "one-time-code", value: this.otpValues[index$1], onInput: e => this.handleInput(e, index$1), onKeyDown: e => this.handleKeyDown(e, index$1), onPaste: e => this.handlePaste(e, index$1), onFocus: this.handleFocus, "aria-label": t.t('Lcz_DigitOfLength', { fallback: 'Digit %1 of %2', params: [number.formatCount(index$1 + 1), number.formatCount(this.length)] }) }))))));
    }
    static get watchers() { return {
        "length": [{
                "handleLengthChange": 0
            }]
    }; }
};
IrOtp.style = irOtpCss();

const irOtpModalCss = () => `:host{display:block;box-sizing:border-box}:host(*){box-sizing:border-box}.otp-modal{--ir-dialog-width:fit-content}.otp-modal-header{display:flex;justify-content:space-between;padding-bottom:1rem;border-bottom:0}.otp-modal-title{margin:0;font-family:var(--wa-font-family-heading) !important;font-weight:var(--wa-font-weight-heading) !important;line-height:var(--wa-line-height-condensed) !important;text-wrap:balance !important;font-size:var(--wa-font-size-l)}.otp-modal-body{display:flex;flex-direction:column;max-height:100%}.verification-message{font-size:var(--wa-font-size-m);max-width:90%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;margin:0;text-align:start;padding-bottom:1rem}.otp-error{margin:0.25rem 0 0;padding:0;font-size:0.875em;color:var(--wa-color-danger-fill-loud)}.otp-resend-timer{margin-top:0.5rem;font-size:0.875em}.otp-resend-btn{margin-top:0.5rem;font-size:var(--wa-font-size-s)}.otp-modal-footer{display:flex;gap:0.5rem;width:100%;border-top:0;flex-direction:row;align-items:center;justify-content:flex-end}.modal-loading-container{display:flex;align-items:center;justify-content:center;height:250px;width:80vw}@media (min-width: 768px){.modal-loading-container{width:380px}.verification-message{max-width:350px}}`;

const IrOtpModal = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.otpFinished = index.createEvent(this, "otpFinished", 7);
    }
    language = 'en';
    /** Number of seconds to wait before allowing OTP resend */
    resendTimer = 60;
    /** URL or endpoint used to validate the OTP */
    requestUrl;
    /** URL or endpoint used to validate the OTP */
    baseOTPUrl;
    /** Whether the resend option should be visible */
    showResend = true;
    /** User's email address to display in the modal and send the OTP to */
    email;
    /** Number of digits the OTP should have */
    otpLength = 6;
    /** ticket for verifying and resending the verification code */
    ticket;
    otp = '';
    error = '';
    isLoading = false;
    timer = 60;
    open = false;
    get el() { return index.getElement(this); }
    timerInterval;
    systemService = new index$3.SystemService();
    apiClientService = new ApiClient.ApiClient();
    otpVerificationSchema = index$1.libExports.z.object({ email: index$1.libExports.z.string().nonempty(), requestUrl: index$1.libExports.z.string().nonempty(), otp: index$1.libExports.z.string().length(this.otpLength) });
    /** Emits the final OTP (or empty on cancel) */
    otpFinished;
    isInitializing;
    componentWillLoad() {
        if (this.ticket) {
            this.apiClientService.setApiClient(this.ticket);
        }
        this.fetchLocale();
    }
    handleTicketChange(newValue, oldValue) {
        if (newValue !== oldValue) {
            this.apiClientService.setApiClient(newValue);
            this.fetchLocale();
        }
    }
    /** Open & reset everything */
    async openModal() {
        this.resetState();
        this.open = true;
        if (this.showResend)
            this.startTimer();
        await this.focusFirstInput();
    }
    /** Hide & clear timer */
    async closeModal() {
        this.open = false;
        this.otp = null;
        this.clearTimer();
    }
    /**
     * Keeps the dialog non-dismissible: Escape / outside-click are ignored, so the
     * flow can only be ended via the Cancel/Verify buttons. Those call closeModal,
     * which turns `open` off first and so lets the dialog close.
     */
    handleDialogHide(e) {
        if (this.open) {
            e.preventDefault();
        }
    }
    async fetchLocale() {
        if (!this.apiClientService.getToken()) {
            return;
        }
        this.isInitializing = true;
        await locale_controller.LocaleController.load({ language: this.language, tables: locale_controller.SCREEN_TABLES.otpModal });
        this.isInitializing = false;
    }
    resetState() {
        this.otp = '';
        this.error = '';
        this.isLoading = false;
        this.timer = 60;
        this.clearTimer();
    }
    startTimer() {
        this.clearTimer();
        this.timerInterval = window.setInterval(() => {
            if (this.timer > 0) {
                this.timer--;
            }
            else {
                this.clearTimer();
            }
        }, 1000);
    }
    clearTimer() {
        if (this.timerInterval) {
            clearInterval(this.timerInterval);
            this.timerInterval = null;
        }
    }
    async focusFirstInput() {
        await new Promise(r => setTimeout(r, 50));
        const first = this.el.querySelector('input');
        first && first.focus();
    }
    handleOtpComplete = (e) => {
        this.error = '';
        this.otp = e.detail;
    };
    async verifyOtp() {
        if (this.otp.length < this.otpLength)
            return;
        this.isLoading = true;
        this.otpVerificationSchema.parse({
            otp: this.otp,
            requestUrl: this.requestUrl,
            email: this.email,
        });
        try {
            await this.systemService.validateOTP({ METHOD_NAME: this.requestUrl, OTP: this.otp });
            this.otpFinished.emit({ otp: this.otp, type: 'success' });
            this.closeModal();
        }
        catch (err) {
            this.error = t.t('Lcz_VerificationFailedTryAgain', { fallback: 'Verification failed. Please try again.' });
        }
        finally {
            this.isLoading = false;
        }
    }
    async resendOtp() {
        if (this.timer > 0)
            return;
        // Resend otp
        try {
            await this.systemService.resendOTP({ METHOD_NAME: this.requestUrl });
            this.timer = 60;
            this.startTimer();
        }
        catch (error) {
            console.log(error);
        }
    }
    handleCancelClicked() {
        if (this.baseOTPUrl === 'Check_OTP_Necessity') {
            this.closeModal();
            this.otpFinished.emit({
                otp: null,
                type: 'cancelled',
            });
            return;
        }
        window.location.reload();
    }
    disconnectedCallback() {
        this.clearTimer();
    }
    render() {
        return (index.h(index.Host, { key: 'd23fbf55634f371511fb4420e914917bb339aacd' }, index.h("ir-dialog", { key: '67152addd263820c1b04e15b063c31d9b900daff', class: "otp-modal", open: this.open, withoutHeader: true, lightDismiss: false, onIrDialogHide: e => this.handleDialogHide(e) }, this.isInitializing || !locales_store.locales.entries ? (index.h("div", { class: "modal-loading-container" }, index.h("ir-spinner", null))) : (index.h(index.Fragment, null, index.h("header", { class: "otp-modal-header" }, index.h("h5", { class: "otp-modal-title" }, t.t('Lcz_VerifyYourIdentity'))), index.h("section", { class: "otp-modal-body" }, index.h("p", { class: "verification-message" }, t.t('Lcz_WeSentYuoVerificationCode'), " ", this.email), index.h("ir-otp", { autoFocus: true, length: this.otpLength, defaultValue: this.otp, onOtpComplete: this.handleOtpComplete }), this.error && index.h("p", { class: "otp-error" }, this.error), this.showResend && (index.h(index.Fragment, null, this.timer > 0 ? (index.h("p", { class: "otp-resend-timer" }, t.t('Lcz_ResendCode'), " 00:", String(this.timer).padStart(2, '0'))) : (index.h("ir-custom-button", { class: "otp-resend-btn", link: true, size: "s", onClickHandler: e => {
                e.stopImmediatePropagation();
                e.stopPropagation();
                this.resendOtp();
            } }, t.t('Lcz_ResendCodeAction', { fallback: 'Didn’t receive code? Resend' })))))), index.h("div", { slot: "footer", class: "ir-dialog__footer" }, index.h("ir-custom-button", { variant: "neutral", appearance: "filled", size: "m", onClickHandler: () => this.handleCancelClicked() }, t.t('Lcz_Cancel', { fallback: 'Cancel' })), index.h("ir-custom-button", { variant: "brand", size: "m", loading: this.isLoading, disabled: this.otp?.length < this.otpLength || this.isLoading, onClickHandler: () => this.verifyOtp() }, t.t('Lcz_VerifyNow'))))))));
    }
    static get watchers() { return {
        "ticket": [{
                "handleTicketChange": 0
            }]
    }; }
};
IrOtpModal.style = irOtpModalCss();

const irPageCss = () => `:host{box-sizing:border-box !important}:host *,:host *::before,:host *::after{box-sizing:inherit !important;padding:0;margin:0}[hidden]{display:none !important}:host{display:block;height:100%;color:var(--wa-color-text-normal);font-size:var(--wa-font-size-m)}.page-title{font-family:var(--wa-font-family-heading);font-weight:var(--wa-font-weight-heading);line-height:var(--wa-line-height-condensed);text-wrap:balance;font-size:var(--wa-font-size-xl)}.page__description{font-size:var(--wa-font-size-m)}.ir-page__container{display:flex;flex-direction:column;gap:var(--wa-space-l, 1.5rem);padding:var(--wa-space-l);position:relative;height:100%;width:100%;max-width:none;margin:0}.tax-page__header{display:flex;gap:var(--wa-space-l, 1.5rem);flex-wrap:wrap;align-items:center;margin-bottom:0.5rem;justify-content:space-between}.page-body{display:flex;flex-direction:column;gap:var(--wa-space-l, 1.5rem)}`;

const IrPage = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    label;
    description;
    /** Endpoints that show the embedded interceptor's full-page loader. Omit to keep the interceptor's default list. */
    handledEndpoints;
    render() {
        return (index.h(index.Host, { key: '04a2ed08c433e9b05792a8968a89db70110a20b6' }, index.h("ir-interceptor", { key: '93ce31339e81a7fad9ee76ddc9a8dbf173815d5b', ...(this.handledEndpoints ? { handledEndpoints: this.handledEndpoints } : {}) }), index.h("ir-toast", { key: '3d330af549c6a194468f03010d22327012e40893' }), index.h("main", { key: 'a28713d52926f1b9df7ede6e73b2e051fbc254cc', part: "main", class: "ir-page__container" }, index.h("header", { key: '32a2b764095269594c59857726eeb0fe6572ac3b', part: "header", class: "tax-page__header" }, index.h("slot", { key: '58e23c3294b3b8a3baf8163886087292810c20c4', name: "heading" }, index.h("div", { key: 'ce04c031b92e566150223c1366700291ab63a28f', class: "tax-page__heading" }, index.h("h3", { key: '51ce57beab9dfe8f67c7470268a99ec280b2b8b7', part: "title", class: "page-title" }, this.label), this.description && (index.h("p", { key: '7906dc4d3f0a02ab1f92bd144af4002fd416b350', part: "description", class: "page__description" }, this.description, index.h("slot", { key: 'b446496583577de5b5c78983b322cc4acdade6f0', name: "page-description" }))))), index.h("slot", { key: '860f5eba7fccc09782bb3e3a3617d72e5356a6aa', name: "page-header" })), index.h("div", { key: '1a1bf958fee50aaadb58bcb9a405345cb943e0fc', part: "body", class: 'page-body' }, index.h("slot", { key: '4fd09d13b8907293549a5ab61d21d8b709d06acd' })))));
    }
};
IrPage.style = irPageCss();

const irPaginationCss = () => `.sc-ir-pagination-h{display:block;font-family:var(--font-family, inherit);font-size:var(--font-size, 0.875rem);color:var(--text-color, #333)}.pagination-container.sc-ir-pagination{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:0.75rem;padding:0.5rem 0;min-height:2.5rem}.pagination__current-page-select.sc-ir-pagination{margin-inline-start:0.5rem;margin-inline-end:0.5rem;max-width:70px}.pagination-container--disabled.sc-ir-pagination{opacity:0.6;pointer-events:none}.pagination-info.sc-ir-pagination{margin:0;color:var(--text-muted, #6c757d);font-size:var(--font-size-sm, 0.875rem);white-space:nowrap;padding:0}.buttons-container.sc-ir-pagination{display:flex;align-items:center;flex-wrap:wrap}.buttons-container.sc-ir-pagination ir-button.sc-ir-pagination{flex-shrink:0}.buttons-container.sc-ir-pagination ir-select.sc-ir-pagination{flex-shrink:0}.page-size-select.sc-ir-pagination{margin:0 0.5rem;min-width:5rem}@media (min-width: 768px){.pagination-container.sc-ir-pagination{flex-direction:row;align-items:center;justify-content:space-between;gap:1.25rem}.pagination-info.sc-ir-pagination{order:0}.buttons-container.sc-ir-pagination{justify-content:flex-end}}@media (max-width: 480px){.pagination-container.sc-ir-pagination{gap:0.5rem}.buttons-container.sc-ir-pagination{justify-content:center;gap:0.125rem}.pagination-info.sc-ir-pagination{text-align:center;width:100%}}@media (prefers-contrast: high){.pagination-info.sc-ir-pagination{color:var(--text-color, #000)}.pagination-container--disabled.sc-ir-pagination{opacity:0.8}}@media (prefers-reduced-motion: reduce){*.sc-ir-pagination{transition:none !important}}.ir-flip-rtl.sc-ir-pagination:dir(rtl){scale:-1 1}`;

const IrPagination = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.pageChange = index.createEvent(this, "pageChange", 7);
        this.pageSizeChange = index.createEvent(this, "pageSizeChange", 7);
        this.firstPage = index.createEvent(this, "firstPage", 7);
        this.lastPage = index.createEvent(this, "lastPage", 7);
        this.previousPage = index.createEvent(this, "previousPage", 7);
        this.nextPage = index.createEvent(this, "nextPage", 7);
    }
    /**
     * Total number of pages available
     */
    pages = 0;
    /**
     * List of all page size
     */
    pageSizes;
    /**
     * Enables a dropdown for changing the number of items displayed per page.
     *
     * When set to `true`, users can select a page size from the `pageSizes` array.
     *
     * **Note:** This prop requires the `pageSizes` prop to be defined with one or more numeric values.
     * If `pageSizes` is empty or undefined, the page size selector will not be displayed.
     *
     * @default false
     */
    allowPageSizeChange;
    /**
     * Total number of records/items
     */
    total = 0;
    /**
     * Current active page number (1-based)
     */
    currentPage = 1;
    /**
     * Range of items currently being displayed
     */
    showing = { from: 0, to: 0 };
    /**
     * Whether to show total records count
     */
    showTotalRecords = true;
    /**
     * Label for the record type (e.g., 'items', 'tasks', 'records')
     */
    recordLabel = '';
    /**
     * Whether the pagination is disabled
     */
    disabled = false;
    /**
     * Page size for calculations
     */
    pageSize = 10;
    /**
     * Emitted when the current page changes
     */
    pageChange;
    /**
     * Emitted when the page size changes
     */
    pageSizeChange;
    /**
     * Emitted when the first page is requested
     */
    firstPage;
    /**
     * Emitted when the last page is requested
     */
    lastPage;
    /**
     * Emitted when the previous page is requested
     */
    previousPage;
    /**
     * Emitted when the next page is requested
     */
    nextPage;
    /**
     * Watch for changes to currentPage prop
     */
    validateCurrentPage(newValue) {
        if (newValue < 1) {
            console.warn('currentPage must be greater than 0');
        }
        if (newValue > this.pages) {
            console.warn('currentPage cannot be greater than total pages');
        }
    }
    /**
     * Watch for changes to pages prop
     */
    validatePages(newValue) {
        if (newValue < 0) {
            console.warn('pages must be greater than or equal to 0');
        }
    }
    /**
     * Renders the item range display text
     * @returns Formatted string showing current range and total
     */
    renderItemRange() {
        if (!this.showTotalRecords) {
            return '';
        }
        const from = Math.max(this.showing.from, 1);
        const to = Math.min(this.showing.to, this.total);
        return `${t.t('Lcz_View', { fallback: 'View' })} ${number.formatNumber(from)} - ${number.formatNumber(to)} ${t.t('Lcz_Of', { fallback: 'of' })} ${number.formatNumber(this.total)} ${this.recordLabel}`;
    }
    /**
     * Handles page change and emits appropriate events
     * @param newPage - The new page number to navigate to
     * @param eventType - The type of navigation event
     */
    handlePageChange(newPage, eventType = 'direct') {
        if (this.disabled || newPage < 1 || newPage > this.pages || newPage === this.currentPage) {
            return;
        }
        const eventData = {
            currentPage: newPage,
            totalPages: this.pages,
            pageSize: this.pageSize,
        };
        // Emit specific event type
        switch (eventType) {
            case 'first':
                this.firstPage.emit(eventData);
                break;
            case 'previous':
                this.previousPage.emit(eventData);
                break;
            case 'next':
                this.nextPage.emit(eventData);
                break;
            case 'last':
                this.lastPage.emit(eventData);
                break;
        }
        // Always emit the general page change event
        this.pageChange.emit(eventData);
    }
    /**
     * Handles page change and emits appropriate events
     * @param newPage - The new page number to navigate to
     * @param eventType - The type of navigation event
     */
    handlePageSizeChange(newPageSize) {
        const eventData = {
            currentPage: this.currentPage,
            totalPages: this.pages,
            pageSize: newPageSize,
        };
        // Emit specific event type
        this.pageSizeChange.emit(eventData);
    }
    /**
     * Checks if the component should be rendered
     * @returns True if pagination should be shown
     */
    shouldRender() {
        return this.pages > 0 && this.total > 0;
    }
    render() {
        if (!this.shouldRender()) {
            return null;
        }
        const isFirstPage = this.currentPage === 1;
        const isLastPage = this.currentPage === this.pages;
        console.log(this.currentPage);
        return (index.h("div", { class: {
                'pagination-container': true,
                'pagination-container--disabled': this.disabled,
            }, role: "navigation", "aria-label": t.t('Lcz_PaginationNavigation', { fallback: 'Pagination Navigation' }) }, this.showTotalRecords && (index.h("p", { class: "pagination-info", "aria-live": "polite" }, this.renderItemRange())), index.h("div", { class: "buttons-container" }, this.allowPageSizeChange && this.pageSizes && (index.h("wa-select", { value: String(this.pageSize), class: "pagination__current-page-select", onchange: e => this.handlePageSizeChange(+e.target.value), "aria-label": t.t('Lcz_CurrentPageOfPages', { fallback: `Current page ${this.currentPage} of ${this.pages}`, params: [this.currentPage, this.pages] }), disabled: this.disabled, size: "s", defaultValue: String(this.pageSize) }, this.pageSizes.map(size => (index.h("wa-option", { value: size.toString(), key: `page-size-${this.recordLabel}-${size}` }, number.formatNumber(size)))))), this.pages > 1 && (index.h(index.Fragment, null, index.h("ir-custom-button", { onClickHandler: () => this.handlePageChange(this.currentPage - 1, 'previous'), variant: "neutral", appearance: "plain", disabled: isFirstPage || this.disabled, "aria-label": t.t('Lcz_GoToPreviousPage', { fallback: 'Go to previous page' }) }, index.h("wa-icon", { class: "ir-flip-rtl", name: "angle-left", label: t.t('Lcz_GoToPreviousPage', { fallback: 'Go to previous page' }) })), index.h("wa-select", { value: this.currentPage?.toString(), class: "pagination__current-page-select", onchange: e => this.handlePageChange(+e.target.value, 'direct'), "aria-label": t.t('Lcz_CurrentPageOfPages', { fallback: `Current page ${this.currentPage} of ${this.pages}`, params: [this.currentPage, this.pages] }), disabled: this.disabled, size: "s", defaultValue: this.currentPage ? this.currentPage?.toString() : '1' }, Array.from(Array(this.pages), (_, i) => i + 1).map(i => (index.h("wa-option", { value: i.toString(), key: `${this.recordLabel}-${i}` }, number.formatNumber(i))))), index.h("ir-custom-button", { "aria-label": t.t('Lcz_GoToNextPage', { fallback: 'Go to next page' }), onClickHandler: () => this.handlePageChange(this.currentPage + 1, 'next'), disabled: isLastPage || this.disabled, variant: "neutral", appearance: "plain" }, index.h("wa-icon", { class: "ir-flip-rtl", name: "angle-right", label: t.t('Lcz_GoToNextPage', { fallback: 'Go to next page' }) })))))));
    }
    static get watchers() { return {
        "currentPage": [{
                "validateCurrentPage": 0
            }],
        "pages": [{
                "validatePages": 0
            }]
    }; }
};
IrPagination.style = irPaginationCss();

const irPoiEditorDialogCss = () => `.sc-ir-poi-editor-dialog-h{display:block}.poi-editor__form.sc-ir-poi-editor-dialog{display:grid;grid-template-columns:repeat(2, minmax(0, 1fr));gap:1rem}.poi-editor__form.sc-ir-poi-editor-dialog>ir-validator.sc-ir-poi-editor-dialog,.poi-editor__type.sc-ir-poi-editor-dialog{grid-column:1 / -1}.ir-dialog__footer.sc-ir-poi-editor-dialog{display:flex;align-items:center;justify-content:flex-end;gap:1rem;width:100%}.poi-editor__label.sc-ir-poi-editor-dialog{display:block;margin-block-end:0.5em;color:var(--wa-form-control-label-color);font-size:var(--wa-font-size-s);font-weight:var(--wa-form-control-label-font-weight);line-height:var(--wa-form-control-label-line-height)}.poi-editor__types.sc-ir-poi-editor-dialog{display:grid;gap:var(--wa-space-xs)}.poi-editor__types.sc-ir-poi-editor-dialog wa-checkbox.sc-ir-poi-editor-dialog::part(base),.poi-editor__types.sc-ir-poi-editor-dialog wa-checkbox.sc-ir-poi-editor-dialog [part~="base"]{inline-size:100%;padding:var(--wa-space-s) var(--wa-space-m);border:var(--wa-border-width-s) var(--wa-border-style) var(--wa-color-surface-border);border-radius:var(--wa-border-radius-m);transition:background-color 150ms ease,     border-color 150ms ease}.poi-editor__types.sc-ir-poi-editor-dialog wa-checkbox.sc-ir-poi-editor-dialog:state(checked)::part(base),.poi-editor__types.sc-ir-poi-editor-dialog wa-checkbox.sc-ir-poi-editor-dialog:state(checked) [part~="base"]{border-color:var(--wa-color-brand-border-loud);background-color:var(--wa-color-brand-fill-quiet)}.poi-editor__types[aria-invalid='true'].sc-ir-poi-editor-dialog wa-checkbox.sc-ir-poi-editor-dialog::part(base),.poi-editor__types[aria-invalid='true'].sc-ir-poi-editor-dialog wa-checkbox.sc-ir-poi-editor-dialog [part~="base"]{border-color:var(--wa-color-danger-border-loud)}@media (hover: hover){.poi-editor__types wa-checkbox.sc-ir-poi-editor-dialog:not(:state(checked)):hover::part(base){background-color:var(--wa-color-neutral-fill-quiet)}}`;

const IrPoiEditorDialog = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.poiDone = index.createEvent(this, "poiDone", 7);
        this.poiEditorClose = index.createEvent(this, "poiEditorClose", 7);
    }
    /** The point of interest to edit. The dialog is open while this is set. */
    poi = null;
    isNew = false;
    draft = null;
    poiDone;
    poiEditorClose;
    formId = `poi-form__id-${v4.v4()}`;
    /** Validates whether a type is ticked. The message is read on failure, so it follows the language. */
    typeSchema = index$1.libExports.z.boolean().superRefine((hasType, ctx) => {
        if (!hasType)
            ctx.addIssue({ code: index$1.libExports.z.ZodIssueCode.custom, message: t.t('Lcz_SelectAtLeastOneType', { fallback: 'Select at least one type' }) });
    });
    handlePoiChange(poi) {
        this.draft = poi ? { ...poi } : null;
    }
    updateDraft(changes) {
        this.draft = { ...this.draft, ...changes };
    }
    submit() {
        const result = PoiSchema.safeParse(this.draft);
        if (result.success)
            this.poiDone.emit(result.data);
    }
    renderType(field, label) {
        return (index.h("wa-checkbox", { size: "s", checked: this.draft[field], defaultChecked: this.draft[field], onchange: e => this.updateDraft({ [field]: e.target.checked }) }, label));
    }
    renderForm() {
        const { name, latitude, longitude } = this.draft;
        return (index.h("form", { id: this.formId, class: "poi-editor__form", onSubmit: e => {
                e.preventDefault();
                this.submit();
            } }, index.h("ir-validator", { schema: PoiBaseSchema.shape.name, value: name, valueEvent: "text-change input input-change" }, index.h("ir-input", { label: t.t('Lcz_Name', { fallback: 'Name' }), value: name, "onText-change": (e) => this.updateDraft({ name: e.detail }) })), index.h("ir-coordinate-fields", { latitude: latitude, longitude: longitude, onCoordinatesChange: e => this.updateDraft(e.detail) }), index.h("div", { class: "poi-editor__type" }, index.h("span", { class: "poi-editor__label", "aria-hidden": "true" }, t.t('Lcz_Type', { fallback: 'Type' })), index.h("ir-validator", { schema: this.typeSchema, value: hasPoiType(this.draft), valueEvent: "", showErrorMessage: true }, index.h("div", { class: "poi-editor__types", role: "group", "aria-label": t.t('Lcz_Type', { fallback: 'Type' }) }, this.renderType('is_pickup_location', t.t('Lcz_IsPickupLocation', { fallback: 'Is a pick-up location' })), this.renderType('is_area', t.t('Lcz_AreaToIncludeHotels', { fallback: 'Area (to include hotels)' })))))));
    }
    render() {
        return (index.h(index.Host, { key: '2d1f6bf944a79620943ddec20b67eb294fac9198', "data-testid": "poi-editor-dialog" }, index.h("ir-dialog", { key: 'f612797d4aab40d3497226c38e2f2b005a9cd5b4', label: this.isNew ? t.t('Lcz_NewPointOfInterest', { fallback: 'New POI' }) : t.t('Lcz_EditFieldAriaLabel', { fallback: 'Edit %1', params: [this.poi?.name ?? ''] }), open: !!this.poi, lightDismiss: false, onIrDialogHide: e => {
                e.stopPropagation();
                this.poiEditorClose.emit();
            } }, this.draft && this.renderForm(), index.h("div", { key: '9cc2baa3481eb9d63a8638316a93ca8026e96126', slot: "footer", class: "ir-dialog__footer" }, index.h("ir-custom-button", { key: 'cb1e62e860d0102ac420325c595050c390ebd7e3', size: "m", "data-dialog": "close", appearance: "filled", variant: "neutral" }, t.t('Lcz_Cancel', { fallback: 'Cancel' })), index.h("ir-custom-button", { key: '0485d33b20da2d53048d013a3e2e59e72eff35da', size: "m", type: "submit", form: this.formId, appearance: "accent", variant: "brand" }, t.t('Lcz_Done', { fallback: 'Done' }))))));
    }
    static get watchers() { return {
        "poi": [{
                "handlePoiChange": 0
            }]
    }; }
};
IrPoiEditorDialog.style = irPoiEditorDialogCss();

const irRemovalDialogCss = () => `.sc-ir-removal-dialog-h{display:block}.ir-dialog__footer.sc-ir-removal-dialog{display:flex;align-items:center;justify-content:flex-end;gap:1rem;width:100%}`;

const IrRemovalDialog = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.removalDialogClose = index.createEvent(this, "removalDialogClose", 7);
    }
    /** The removal waiting for an answer. The dialog is open while this is set. */
    removal = null;
    /** The last removal, kept so the text does not vanish while the dialog closes. */
    shown = null;
    removalDialogClose;
    handleRemovalChange(removal) {
        if (removal)
            this.shown = removal;
    }
    confirm() {
        // Null once answered, so a double click cannot apply it twice.
        this.removal?.apply();
        this.removalDialogClose.emit();
    }
    render() {
        return (index.h(index.Host, { key: '4e3b2e7e04d0e1b4c1064d4c467c185b8ebfef1d', "data-testid": "removal-dialog" }, index.h("ir-dialog", { key: '8265216027703e0775948f5b04148c9a752d94d0', label: t.t('Lcz_Alert', { fallback: 'Alert' }), open: !!this.removal, lightDismiss: false, onIrDialogHide: e => {
                e.stopPropagation();
                this.removalDialogClose.emit();
            } }, index.h("span", { key: '9667557f8638d10ec2a50e3e5b8de80a621519e6' }, this.shown?.message), index.h("div", { key: '624533df87d59ae35aa298f454b6a75ccfa6d4b2', slot: "footer", class: "ir-dialog__footer" }, index.h("ir-custom-button", { key: '3f5158dccf2608b34f6c5e6bce98466e60b23d40', size: "m", "data-dialog": "close", appearance: "filled", variant: "neutral" }, t.t('Lcz_Cancel', { fallback: 'Cancel' })), index.h("ir-custom-button", { key: 'b73c64a86b861466600fd97f11c293b6d6e3b063', size: "m", appearance: "accent", variant: "danger", onClickHandler: () => this.confirm() }, this.shown?.confirmLabel)))));
    }
    static get watchers() { return {
        "removal": [{
                "handleRemovalChange": 0
            }]
    }; }
};
IrRemovalDialog.style = irRemovalDialogCss();

const irSpinnerCss = () => ``;

const IrSpinner = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    get el() { return index.getElement(this); }
    /**
     * Size of the spinner (diameter).
     * Example: `size={2}` with `unit="rem"` sets spinner to `2rem`.
     */
    size;
    /**
     * Thickness of the spinner's border.
     * Example: `borderWidth={4}` renders a `4px` or `4rem` thick border.
     */
    borderWidth;
    /**
     * CSS unit used for `size` and `borderWidth`.
     * Can be `'px'` or `'rem'`.
     */
    unit = 'rem';
    /**
     * Color of the spinner.
     * Accepts any valid CSS color string.
     */
    color;
    componentWillLoad() {
        this.initStyles();
    }
    handleSpinnerSizeChange() {
        this.initStyles();
    }
    handleSpinnerBorderWidthChange() {
        this.initStyles();
    }
    handleSpinnerUnitChange() {
        this.initStyles();
    }
    handleSpinnerColorChange() {
        this.initStyles();
    }
    /**
     * Applies CSS custom properties based on current prop values.
     */
    initStyles() {
        if (this.size) {
            this.applyCssElement(`${this.size}${this.unit}`, '--ir-spinner-size');
        }
        if (this.borderWidth) {
            this.applyCssElement(`${this.borderWidth}${this.unit}`, '--ir-spinner-size');
        }
        if (this.color) {
            this.applyCssElement(`${this.color}`, '--ir-spinner-color');
        }
    }
    /**
     * Helper function to set CSS custom properties on the host element.
     *
     * @param value - The CSS value to apply
     * @param key - The CSS custom property name (e.g., `--ir-spinner-size`)
     */
    applyCssElement(value, key) {
        this.el.style.setProperty(key, value);
    }
    render() {
        return (index.h(index.Host, { key: '8a076112302ad82151f29162b74b75b73c6ff525' }, index.h("wa-spinner", { key: 'be5a4d59f39c4f9c7182995f5c929681223b02cf', style: { 'fontSize': '2rem', '--track-width': '3px' } })));
    }
    static get watchers() { return {
        "size": [{
                "handleSpinnerSizeChange": 0
            }],
        "borderWidth": [{
                "handleSpinnerBorderWidthChange": 0
            }],
        "unit": [{
                "handleSpinnerUnitChange": 0
            }],
        "color": [{
                "handleSpinnerColorChange": 0
            }]
    }; }
};
IrSpinner.style = irSpinnerCss();

const irToastCss = () => `button.sc-ir-toast,p.sc-ir-toast,h3.sc-ir-toast,div.sc-ir-toast{all:unset}.sc-ir-toast-h{--rd-viewport-padding:25px;--rd-slide-sign:1;--rd-success:#2b9a66;position:fixed;bottom:0;inset-inline-end:0;display:flex;flex-direction:column;padding:var(--rd-viewport-padding);gap:10px;max-width:100vw;margin:0;list-style:none;z-index:2147483647;outline:none;pointer-events:none;-webkit-user-select:none;user-select:none}@media (prefers-color-scheme: dark){.sc-ir-toast-h{--rd-success:#33b074}}p.sc-ir-toast{color:hsla(222.2, 84%, 4.9%, 0.8);font-size:13px;line-height:1.3}h1.sc-ir-toast,h2.sc-ir-toast,h3.sc-ir-toast,h4.sc-ir-toast,h5.sc-ir-toast,h6.sc-ir-toast{font-weight:500;color:hsl(222.2, 84%, 4.9%);font-size:15px}.sc-ir-toast-h:dir(rtl){--rd-slide-sign:-1}[position='top-left'].sc-ir-toast-h,[position='bottom-left'].sc-ir-toast-h{--rd-slide-sign:-1}[position='top-left'].sc-ir-toast-h:dir(rtl),[position='bottom-left'].sc-ir-toast-h:dir(rtl){--rd-slide-sign:1}[position='top-left'].sc-ir-toast-h{top:0;inset-inline-start:0}[position='top-right'].sc-ir-toast-h{top:0;inset-inline-end:0}[position='bottom-left'].sc-ir-toast-h{bottom:0;inset-inline-start:0}[position='bottom-right'].sc-ir-toast-h{bottom:0;inset-inline-end:0}.icon-container.sc-ir-toast{height:25px;width:25px;border-radius:25px;display:flex;align-items:center;justify-content:center;padding:0;margin:0}.icon-container.sc-ir-toast>svg.sc-ir-toast{margin:0;color:white;stroke-width:5px}.success.sc-ir-toast{background-color:var(--rd-success)}.error.sc-ir-toast{background-color:red}.ToastRoot.sc-ir-toast{background-color:hsl(0, 0%, 100%);border-radius:0.5rem;box-shadow:hsl(206 22% 7% / 35%) 0px 10px 38px -10px,     hsl(206 22% 7% / 20%) 0px 10px 20px -15px;padding:15px;display:grid;grid-template-areas:'title action' 'description action';grid-template-columns:auto max-content;column-gap:15px;align-items:center;pointer-events:none;opacity:0;border:1px solid hsl(214.3, 31.8%, 91.4%);position:relative}.ToastRoot[data-state='open'].sc-ir-toast{pointer-events:all;animation:slideIn 150ms cubic-bezier(0.16, 1, 0.3, 1)}.ToastRoot[data-state='closed'].sc-ir-toast{pointer-events:none;animation:hide 100ms ease-in}@-webkit-keyframes slideIn{from{transform:translateX(calc(var(--rd-offset-width, 100%) * var(--rd-slide-sign)))}to{transform:translateX(0)}}@keyframes slideIn{from{transform:translateX(calc(var(--rd-offset-width, 100%) * var(--rd-slide-sign)))}to{transform:translateX(0)}}.ToastTitle.sc-ir-toast{grid-area:title;font-weight:500;color:hsl(222.2, 84%, 4.9%);font-size:15px}.ToastDescription.sc-ir-toast{grid-area:description;margin:0;margin-top:5px;color:hsla(222.2, 84%, 4.9%, 0.8);font-size:13px;line-height:1.3;overflow:hidden;text-overflow:ellipsis}.ToastAction.sc-ir-toast{grid-area:action}`;

const IrToast = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
    }
    get el() { return index.getElement(this); }
    /**
     * Position where toasts will appear.
     * Options include: `'top-left'`, `'top-right'`, `'bottom-left'`, `'bottom-right'`.
     */
    position = 'top-right';
    connectedCallback() {
        pageServices_store.connectPageService('toast', this.el);
    }
    disconnectedCallback() {
        pageServices_store.disconnectPageService('toast', this.el);
    }
    get providerPosition() {
        const map = {
            'top-left': 'top-start',
            'top-right': 'top-end',
            'bottom-left': 'bottom-start',
            'bottom-right': 'bottom-end',
        };
        return map[this.position] ?? 'top-end';
    }
    render() {
        // ir-toast-provider renders the ir-toast-item stack and listens for
        // `toast` events on the body, so this component is a thin shell kept
        // for backwards compatibility with the many pages that embed it.
        return index.h("ir-toast-provider", { key: '9836df2b19e3f39371b0e6bf29fd3703b701bc37', position: this.providerPosition });
    }
};
IrToast.style = irToastCss();

const irToastItemCss = () => `:host{box-sizing:border-box !important}:host *,:host *::before,:host *::after{box-sizing:inherit !important;padding:0;margin:0}[hidden]{display:none !important}:host{display:block;--accent-width:4px}.accent{flex:0 0 auto;width:var(--accent-width);background:var(--accent-color)}.toast-item{display:flex;align-items:stretch;background:var(--wa-color-surface-raised);border:var(--wa-border-width-s) solid var(--wa-color-surface-border);border-radius:var(--wa-border-radius-m);box-shadow:var(--wa-shadow-l);overflow:hidden;animation:toast-enter 280ms cubic-bezier(0.16, 1, 0.3, 1) both}:host([data-placement^='bottom']) .toast-item{animation-name:toast-enter-up}:host([data-leaving]) .toast-item{animation:toast-exit 200ms cubic-bezier(0.23, 1, 0.32, 1) both;pointer-events:none}.icon{display:flex;align-items:center;padding:var(--wa-space-l);padding-inline-end:0px;color:var(--accent-color);font-size:1.25em}.content{font-size:var(--wa-font-size-s);flex:1 1 auto;align-self:center;min-width:0px;padding:var(--wa-space-l);color:var(--wa-color-text-normal)}::slotted([data-toast-title]){display:block;font-weight:var(--wa-font-weight-semibold, 600);color:var(--wa-color-text-normal)}::slotted([data-toast-description]){display:block;margin-top:2px;color:var(--wa-color-text-quiet)}::slotted([data-toast-action]){display:inline-flex;margin-top:var(--wa-space-s);padding:0.25rem 0.625rem;border:var(--wa-border-width-s) solid var(--wa-color-surface-border);border-radius:var(--wa-border-radius-s);background:transparent;color:var(--accent-color);font:inherit;font-size:var(--wa-font-size-s);font-weight:600;cursor:pointer;transition:background-color var(--wa-transition-fast)}::slotted([data-toast-action]:hover){background:var(--wa-color-neutral-fill-quiet)}::slotted([data-toast-action]:focus-visible){outline:2px solid var(--wa-color-brand-fill-loud);outline-offset:2px}.close-button wa-progress-ring{--size:30px;--track-width:2px;--indicator-width:2px;--track-color:var(--wa-color-surface-border);--indicator-color:var(--accent-color);--indicator-transition-duration:150ms;font-size:var(--wa-font-size-xs)}.close-button{flex:0 0 auto;display:flex;align-items:center;justify-content:center;align-self:stretch;padding-inline:var(--wa-space-l);background:transparent;border:none;border-start-end-radius:var(--border-radius);border-end-end-radius:var(--border-radius);color:var(--wa-color-neutral-on-quiet);font-size:inherit;cursor:pointer;transition:background-color var(--wa-transition-fast)}.close-button:hover{background:var(--wa-color-neutral-fill-quiet);color:var(--wa-color-text-normal)}.close-button:focus-visible{outline:2px solid var(--wa-color-brand-fill-loud);outline-offset:-2px}@keyframes toast-enter{from{opacity:0;transform:translateY(-12px) scale(0.96)}to{opacity:1;transform:none}}@keyframes toast-enter-up{from{opacity:0;transform:translateY(12px) scale(0.96)}to{opacity:1;transform:none}}@keyframes toast-exit{to{opacity:0;transform:scale(0.95)}}@keyframes toast-fade-in{from{opacity:0}to{opacity:1}}@media (prefers-reduced-motion: reduce){.toast-item,:host([data-placement^='bottom']) .toast-item{animation:toast-fade-in 120ms linear both}:host([data-leaving]) .toast-item{animation:none}}:host([data-entered]:not([data-leaving])) .toast-item{animation:none}`;

const IrToastItem = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.irDismiss = index.createEvent(this, "irDismiss", 7);
    }
    get el() { return index.getElement(this); }
    variant = 'neutral';
    /** Auto-dismiss delay in milliseconds. Pass `0` or `Infinity` for a persistent toast. */
    duration = 5000;
    /** Whether the close button is rendered. */
    dismissible = true;
    progress = 100;
    leaving = false;
    entered = false;
    /** Emitted once the exit animation finishes and the toast should be removed from the DOM. */
    irDismiss;
    timer;
    remainingMs;
    resumedAt;
    timerStarted = false;
    hiding = false;
    hovered = false;
    focused = false;
    componentDidLoad() {
        if (!this.timerStarted) {
            this.startTimer();
        }
        // Once the enter animation has played, mark the host so re-parenting (the
        // provider moving the toast layer in/out of a modal dialog) never replays it.
        const markEntered = () => {
            clearTimeout(fallback);
            this.entered = true;
        };
        const fallback = window.setTimeout(markEntered, 500);
        this.el.shadowRoot?.querySelector('.toast-item')?.addEventListener('animationend', markEntered, { once: true });
    }
    connectedCallback() {
        document.addEventListener('visibilitychange', this.handleVisibilityChange);
        // Re-parenting disconnects and reconnects the element; resume the countdown
        // with whatever time was left when it was paused.
        if (this.timerStarted && !this.hovered && !this.focused) {
            this.resumeTimer();
        }
    }
    disconnectedCallback() {
        document.removeEventListener('visibilitychange', this.handleVisibilityChange);
        this.pauseTimer();
    }
    /** Starts the auto-dismiss countdown. Safe to call more than once. */
    async startTimer() {
        this.timerStarted = true;
        if (this.hovered || this.focused) {
            return;
        }
        this.resumeTimer();
    }
    /** Plays the exit animation, then emits `irDismiss`. */
    async hide() {
        if (this.hiding) {
            return;
        }
        this.hiding = true;
        this.pauseTimer();
        if (!this.prefersReducedMotion()) {
            this.leaving = true;
            await new Promise(resolve => {
                const done = () => {
                    clearTimeout(fallback);
                    resolve();
                };
                // Safety timeout in case animationend never fires (display:none ancestors, etc.)
                const fallback = window.setTimeout(done, 300);
                this.el.shadowRoot?.querySelector('.toast-item')?.addEventListener('animationend', done, { once: true });
            });
        }
        this.irDismiss.emit();
    }
    get hasTimer() {
        return Number.isFinite(this.duration) && this.duration > 0;
    }
    prefersReducedMotion() {
        return typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    }
    // The countdown is wall-clock based so it survives pauses, re-parenting, and
    // interval throttling in background tabs without drifting.
    resumeTimer() {
        if (!this.hasTimer || this.hiding || this.timer || document.hidden) {
            return;
        }
        this.remainingMs = this.remainingMs ?? this.duration;
        this.resumedAt = Date.now();
        this.timer = window.setInterval(() => {
            const left = this.remainingMs - (Date.now() - this.resumedAt);
            this.progress = Math.max(0, (left / this.duration) * 100);
            if (left <= 0) {
                this.hide();
            }
        }, 100);
    }
    pauseTimer() {
        if (this.timer) {
            this.remainingMs = Math.max(0, this.remainingMs - (Date.now() - this.resumedAt));
            clearInterval(this.timer);
            this.timer = undefined;
        }
    }
    handleVisibilityChange = () => {
        if (document.hidden) {
            this.pauseTimer();
        }
        else {
            this.updateInteraction();
        }
    };
    updateInteraction() {
        if (this.hovered || this.focused) {
            // Reset the countdown while the user is interacting; it restarts from
            // the full duration once they move away.
            this.pauseTimer();
            this.remainingMs = this.duration;
            this.progress = 100;
        }
        else if (this.timerStarted) {
            this.resumeTimer();
        }
    }
    handleMouseEnter = () => {
        this.hovered = true;
        this.updateInteraction();
    };
    handleMouseLeave = () => {
        this.hovered = false;
        this.updateInteraction();
    };
    handleFocusIn = () => {
        this.focused = true;
        this.updateInteraction();
    };
    handleFocusOut = () => {
        this.focused = false;
        this.updateInteraction();
    };
    handleClose = () => {
        this.hide();
    };
    render() {
        return (index.h(index.Host, { key: '95b5a9f2270885d9b8559cc78becebcabfccb697', "data-leaving": this.leaving ? 'true' : undefined, "data-entered": this.entered ? 'true' : undefined, style: { '--accent-color': `var(--wa-color-${this.variant}-fill-loud)` } }, index.h("div", { key: 'bd39e616114318fb19f8fd101de3ba163b48e488', class: 'toast-item', onMouseEnter: this.handleMouseEnter, onMouseLeave: this.handleMouseLeave, onFocusin: this.handleFocusIn, onFocusout: this.handleFocusOut }, index.h("div", { key: '791af0626ff6bfada42ee20669ab091604719f01', part: "accent", class: "accent" }), index.h("div", { key: '7186bacb6b1741e03bea797cd1fc9d72061c58fb', part: "icon", class: "icon" }, index.h("slot", { key: '8079a5bc27a1322bcd170651f0a7faa51b9c1a58', name: "icon" })), index.h("div", { key: '21cc2e4f76e67142d7cfd612d5fa757051ede44c', part: "content", class: "content" }, index.h("slot", { key: '4adf4d8404a257a08b17dd083124413c74c7052a' })), this.dismissible && (index.h("button", { key: '00ce73ea314d684724426d7ce9e4bb902ac5c505', part: "close-button", class: "close-button", type: "button", "aria-label": t.t('Lcz_CloseNotification', { fallback: 'Close notification' }), onClick: this.handleClose }, this.hasTimer ? (index.h("wa-progress-ring", { part: "progress-ring", "aria-hidden": "true", exportparts: "\n                  base:progress-ring__base,\n                  label:progress-ring__label,\n                  track:progress-ring__track,\n                  indicator:progress-ring__indicator\n                ", value: this.progress }, index.h("wa-icon", { part: "close-icon", exportparts: "svg:close-icon__svg", name: "xmark", library: "system", variant: "solid", "aria-hidden": "true" }))) : (index.h("wa-icon", { part: "close-icon", exportparts: "svg:close-icon__svg", name: "xmark", library: "system", variant: "solid", "aria-hidden": "true" })))))));
    }
};
IrToastItem.style = irToastItemCss();

const irToastProviderCss = () => `:host{display:contents}`;

// In current Chrome, anything outside a modal dialog (`showModal()`) is inert —
// including popovers shown *after* the dialog, even though they paint above it.
// The only place a toast stays clickable while an ir-drawer/wa-dialog is open is
// *inside* the topmost modal dialog's subtree. The provider therefore keeps all
// toasts in a single fixed "layer" element that lives in document.body as a
// popover="manual" (top layer) when no modal is open, and re-parents into the
// topmost modal dialog whenever one opens.
const EDGE_PADDING = 16; // px from screen edges
const ITEM_GAP = 8; // px between toasts
// Pages and feature roots alike embed ir-toast (which renders a provider), so
// several providers can be connected at once — each listening for `toast`
// events on the body. Only the most recently connected provider handles them,
// so one event never produces duplicate toasts.
const connectedProviders = [];
/** `matches()` that tolerates engines without the pseudo-class (e.g. Stencil mock-doc). */
function safeMatches(el, selector) {
    try {
        return el.matches(selector);
    }
    catch (e) {
        return false;
    }
}
/** Finds the native <dialog> rendered by a component (e.g. ir-drawer → wa-drawer → dialog). */
function findDialogIn(el) {
    if (!el) {
        return null;
    }
    if (el instanceof HTMLDialogElement) {
        return el;
    }
    const root = el.shadowRoot;
    if (!root) {
        return null;
    }
    const direct = root.querySelector('dialog');
    if (direct) {
        return direct;
    }
    for (const child of Array.from(root.querySelectorAll('*'))) {
        const nested = findDialogIn(child);
        if (nested) {
            return nested;
        }
    }
    return null;
}
const IrToastProvider = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.toastAction = index.createEvent(this, "toastAction", 7);
    }
    position = 'top-end';
    /** Pins the toast layer to RTL. Leave unset to inherit the document direction. */
    rtl = false;
    duration = 5000;
    /** Maximum number of toasts shown at once; when exceeded, the oldest are dismissed. */
    maxToasts = 5;
    /** Emitted when a toast's action button is clicked. */
    toastAction;
    items = [];
    layer = null;
    liveRegion = null;
    modalStack = [];
    positionCache = new Map();
    hostDialog = null;
    connectedCallback() {
        connectedProviders.push(this);
        document.addEventListener('keydown', this.handleKeyDown);
    }
    disconnectedCallback() {
        const index = connectedProviders.indexOf(this);
        if (index > -1) {
            connectedProviders.splice(index, 1);
        }
        document.removeEventListener('keydown', this.handleKeyDown);
        this.hostDialog?.removeEventListener('close', this.handleHostDialogClose);
        this.hostDialog = null;
        this.layer?.remove();
        this.layer = null;
        this.liveRegion = null;
        this.items = [];
        this.modalStack = [];
    }
    handleToast(event) {
        if (connectedProviders[connectedProviders.length - 1] !== this) {
            return;
        }
        const detail = event?.detail || {};
        // Legacy IToast emitters (ir-interceptor, booking details, …) often send an
        // empty description and put the message in `title`, or vice versa.
        const title = detail.title || detail.description || t.t('Lcz_Notification', { fallback: 'Notification' });
        const payload = {
            ...detail,
            title,
            description: detail.title ? detail.description || undefined : undefined,
            type: this.normalizeType(detail.type),
        };
        this.addToast(payload);
    }
    // A modal dialog opening makes everything outside it inert; track it and move
    // the toast layer inside so toasts stay visible and clickable above it.
    handleOverlayShow(event) {
        const dialog = findDialogIn(event.target);
        if (!dialog) {
            return;
        }
        this.modalStack = this.modalStack.filter(d => d !== dialog);
        this.modalStack.push(dialog);
        // Defer so the dialog is actually modal (showModal may run after the event).
        requestAnimationFrame(() => this.relocateLayer());
    }
    // Wrapper components (ir-dialog) stop the wa-* events and re-emit them under
    // their own names, so both vocabularies must be listened for. Only the
    // after-hide events are reliable for relocation: at wa-hide/irDialogHide time
    // the native dialog is still `:modal` for the duration of the close animation.
    handleOverlayHide() {
        if (!this.layer) {
            return;
        }
        requestAnimationFrame(() => this.relocateLayer());
    }
    async addToast(toast) {
        const id = toast.id ?? this.generateToastId();
        const type = toast.type ?? 'info';
        const item = document.createElement('ir-toast-item');
        item.variant = this.mapVariant(type);
        item.duration = toast.duration ?? this.duration;
        item.dismissible = toast.dismissible ?? true;
        item.setAttribute('data-placement', this.position);
        Object.assign(item.style, {
            pointerEvents: 'auto',
            minWidth: '20rem',
            maxWidth: `min(28rem, calc(100vw - ${EDGE_PADDING * 2}px))`,
        });
        item.append(this.buildIcon(type), ...this.buildContent(id, toast));
        item.addEventListener('irDismiss', () => this.destroyItem(item));
        const layer = this.ensureLayer();
        this.relocateLayer();
        this.capturePositions();
        layer.prepend(item);
        this.items.unshift({ id, el: item });
        for (const extra of this.items.slice(this.maxToasts)) {
            extra.el.hide();
        }
        this.showLayerIfNeeded();
        requestAnimationFrame(() => this.animatePositions());
        this.announce(`${this.typeLabel(type)}: ${toast.title}${toast.description ? '. ' + toast.description : ''}`, type === 'error' || type === 'danger');
        return id;
    }
    async removeToast(id) {
        const entry = this.items.find(item => item.id === id);
        if (!entry) {
            return;
        }
        await entry.el.hide();
    }
    async clearAllToasts() {
        await Promise.all(this.items.map(({ el }) => el.hide()));
    }
    handleHostDialogClose = () => {
        requestAnimationFrame(() => this.relocateLayer());
    };
    handleKeyDown = async (event) => {
        // Let modal drawers/dialogs consume Escape first (they mark it defaultPrevented).
        await new Promise(resolve => setTimeout(resolve));
        if (event.key === 'Escape' && !event.defaultPrevented && this.items.length > 0) {
            event.preventDefault();
            this.removeToast(this.items[0].id);
        }
    };
    destroyItem(el) {
        if (!el.parentElement) {
            return;
        }
        this.capturePositions();
        el.remove();
        this.items = this.items.filter(item => item.el !== el);
        if (this.items.length === 0) {
            this.hideLayer();
        }
        else {
            requestAnimationFrame(() => this.animatePositions());
        }
    }
    ensureLayer() {
        if (this.layer) {
            this.applyLayerPlacement();
            return this.layer;
        }
        const layer = document.createElement('div');
        layer.setAttribute('data-ir-toast-layer', '');
        Object.assign(layer.style, {
            position: 'fixed',
            display: 'flex',
            gap: `${ITEM_GAP}px`,
            padding: `${EDGE_PADDING}px`,
            boxSizing: 'border-box',
            left: '0',
            right: '0',
            width: 'auto',
            height: 'auto',
            maxHeight: '100dvh',
            margin: '0',
            border: 'none',
            background: 'transparent',
            overflow: 'visible',
            pointerEvents: 'none',
            zIndex: '2147483647',
        });
        // Visually hidden live region travels with the layer so announcements are
        // never inside an inert subtree while a modal drawer is open.
        const liveRegion = document.createElement('div');
        liveRegion.setAttribute('data-ir-toast-live-region', '');
        liveRegion.style.cssText = 'position:absolute;width:1px;height:1px;overflow:hidden;white-space:nowrap;clip-path:inset(50%);pointer-events:none;';
        layer.append(liveRegion);
        this.layer = layer;
        this.liveRegion = liveRegion;
        this.applyLayerPlacement();
        return layer;
    }
    applyLayerPlacement() {
        if (!this.layer) {
            return;
        }
        const [vertical = 'top', horizontal = 'end'] = this.position.split('-');
        const s = this.layer.style;
        s.flexDirection = vertical === 'bottom' ? 'column-reverse' : 'column';
        s.top = vertical === 'bottom' ? 'auto' : '0';
        s.bottom = vertical === 'bottom' ? '0' : 'auto';
        s.alignItems = horizontal === 'center' ? 'center' : horizontal === 'start' ? 'flex-start' : 'flex-end';
        // The layer lives in document.body (and is re-parented into modal dialogs), so it already
        // inherits the document direction. Only an explicit `rtl` opt-in pins it; forcing 'ltr'
        // otherwise would un-mirror every toast on an RTL page.
        if (this.rtl) {
            this.layer.setAttribute('dir', 'rtl');
        }
        else {
            this.layer.removeAttribute('dir');
        }
    }
    /** Deep-scans the document (piercing shadow roots) for open modal dialogs. */
    findOpenModalDialogs() {
        const found = [];
        const walk = (root) => {
            for (const dialog of Array.from(root.querySelectorAll('dialog'))) {
                if (safeMatches(dialog, ':modal')) {
                    found.push(dialog);
                }
            }
            for (const el of Array.from(root.querySelectorAll('*'))) {
                if (el.shadowRoot) {
                    walk(el.shadowRoot);
                }
            }
        };
        walk(document);
        return found;
    }
    /** Moves the layer into the topmost open modal dialog, or back to document.body. */
    relocateLayer() {
        const layer = this.layer;
        if (!layer) {
            return;
        }
        // Event tracking can miss dialogs opened before this provider connected,
        // so always reconcile against the dialogs that are actually open.
        const open = this.findOpenModalDialogs();
        this.modalStack = this.modalStack.filter(dialog => open.includes(dialog));
        const host = this.modalStack[this.modalStack.length - 1] ?? open[open.length - 1] ?? document.body;
        const inDialog = host !== document.body;
        // Safety net: the native `close` event always fires on the hosting <dialog>
        // itself, even when a wrapper component swallows the wa-* events, so the
        // layer can never be stranded inside a closed dialog.
        if (this.hostDialog !== host) {
            this.hostDialog?.removeEventListener('close', this.handleHostDialogClose);
            this.hostDialog = inDialog ? host : null;
            this.hostDialog?.addEventListener('close', this.handleHostDialogClose);
        }
        if (layer.parentNode !== host) {
            if (safeMatches(layer, ':popover-open')) {
                layer.hidePopover?.();
            }
            if (inDialog) {
                layer.removeAttribute('popover');
            }
            else {
                layer.setAttribute('popover', 'manual');
            }
            host.append(layer);
            // Re-parenting disconnects the items, which clears their countdown timers
            // (and Stencil may run the deferred disconnect *after* reconnect). Restart
            // them once the move has fully settled.
            requestAnimationFrame(() => {
                for (const { el } of this.items) {
                    el.startTimer?.();
                }
            });
        }
        else if (!inDialog && !layer.hasAttribute('popover')) {
            layer.setAttribute('popover', 'manual');
        }
        this.showLayerIfNeeded();
    }
    showLayerIfNeeded() {
        const layer = this.layer;
        if (!layer || this.items.length === 0) {
            return;
        }
        if (layer.hasAttribute('popover') && !safeMatches(layer, ':popover-open')) {
            try {
                layer.showPopover?.();
            }
            catch (e) {
                // Popover may be mid-transition
            }
        }
    }
    hideLayer() {
        const layer = this.layer;
        if (layer && safeMatches(layer, ':popover-open')) {
            layer.hidePopover?.();
        }
    }
    announce(text, assertive) {
        const trimmed = text.trim();
        if (!this.liveRegion || !trimmed) {
            return;
        }
        const announcer = document.createElement('div');
        announcer.setAttribute('role', assertive ? 'alert' : 'status');
        announcer.setAttribute('aria-live', assertive ? 'assertive' : 'polite');
        announcer.setAttribute('aria-atomic', 'true');
        this.liveRegion.append(announcer);
        // Double rAF so assistive tech registers the live region before content lands.
        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                announcer.textContent = trimmed;
            });
        });
        setTimeout(() => announcer.remove(), 1000);
    }
    buildIcon(type) {
        const names = {
            success: 'circle-check',
            warning: 'triangle-exclamation',
            error: 'circle-xmark',
            danger: 'circle-xmark',
        };
        const icon = document.createElement('wa-icon');
        icon.setAttribute('slot', 'icon');
        icon.setAttribute('name', names[type] ?? 'circle-info');
        icon.setAttribute('aria-hidden', 'true');
        return icon;
    }
    buildContent(id, toast) {
        const nodes = [];
        const title = document.createElement('strong');
        title.setAttribute('data-toast-title', '');
        title.textContent = toast.title;
        nodes.push(title);
        if (toast.description) {
            const description = document.createElement('div');
            description.setAttribute('data-toast-description', '');
            description.textContent = toast.description;
            nodes.push(description);
        }
        if (toast.actionLabel) {
            const action = document.createElement('button');
            action.type = 'button';
            action.setAttribute('data-toast-action', '');
            action.textContent = toast.actionLabel;
            action.addEventListener('click', () => {
                this.toastAction.emit({ id });
                this.removeToast(id);
            });
            nodes.push(action);
        }
        return nodes;
    }
    capturePositions() {
        this.positionCache.clear();
        for (const { el } of this.items) {
            this.positionCache.set(el, el.getBoundingClientRect());
        }
    }
    animatePositions() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            this.positionCache.clear();
            return;
        }
        for (const { el } of this.items) {
            const oldRect = this.positionCache.get(el);
            if (!oldRect) {
                continue;
            }
            const newRect = el.getBoundingClientRect();
            const deltaY = oldRect.top - newRect.top;
            if (Math.abs(deltaY) > 1) {
                // Animate `translate` so it never conflicts with `transform`-based CSS animations.
                el.animate?.([{ translate: `0 ${deltaY}px` }, { translate: '0 0' }], {
                    duration: 200,
                    easing: 'cubic-bezier(0.2, 0, 0, 1)',
                });
            }
        }
        this.positionCache.clear();
    }
    generateToastId() {
        return `toast-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`;
    }
    /** Accepts both the provider's own types and the legacy IToast vocabulary ('error', 'custom'). */
    normalizeType(type) {
        switch (type) {
            case 'success':
            case 'warning':
            case 'error':
            case 'danger':
                return type;
            default:
                return 'info';
        }
    }
    /** Localized name of the toast type, spoken ahead of the message by the live region. */
    typeLabel(type) {
        switch (type) {
            case 'success':
                return t.t('Lcz_Success', { fallback: 'Success' });
            case 'warning':
                return t.t('Lcz_Warning', { fallback: 'Warning' });
            case 'error':
                return t.t('Lcz_Error', { fallback: 'Error' });
            case 'danger':
                return t.t('Lcz_Danger', { fallback: 'Danger' });
            default:
                return t.t('Lcz_Info', { fallback: 'Info' });
        }
    }
    mapVariant(type) {
        switch (type) {
            case 'success':
                return 'success';
            case 'warning':
                return 'warning';
            case 'error':
            case 'danger':
                return 'danger';
            default:
                return 'brand';
        }
    }
    render() {
        return index.h(index.Host, { key: '89328fdd1b2aef9cf4a60181b991d504e1f04d24' });
    }
};
IrToastProvider.style = irToastProviderCss();

const irValidatorCss = () => `:host{display:block;position:relative}.error-message{font-weight:var(--wa-form-control-hint-font-weight);margin-block-start:0.5em;font-size:var(--wa-font-size-smaller);line-height:var(--wa-form-control-label-line-height);color:var(--wa-color-danger-fill-loud);}`;

var __decorate = (undefined && undefined.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function")
        r = Reflect.decorate(decorators, target, key, desc);
    else
        for (var i = decorators.length - 1; i >= 0; i--)
            if (d = decorators[i])
                r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
const IrValidator = class {
    constructor(hostRef) {
        index.registerInstance(this, hostRef);
        this.validationChange = index.createEvent(this, "irValidationChange", 7);
        this.valueChange = index.createEvent(this, "irValueChange", 7);
    }
    get el() { return index.getElement(this); }
    /** Zod schema used to validate the child control's value. */
    schema;
    value;
    asyncValidation;
    showErrorMessage;
    /** Enables automatic validation on every value change. */
    autovalidate;
    /** Optional form id. Falls back to the closest ancestor form when omitted. */
    form;
    /** Event names (space/comma separated) dispatched when the child value changes. */
    valueEvent = 'input input-change value-change select-change';
    /** Event names (space/comma separated) dispatched when the child loses focus. */
    blurEvent = 'blur input-blur select-blur';
    /** Debounce delay (ms) before running validation for autovalidated changes. */
    validationDebounce = 200;
    /** Emits whenever the validation state toggles. */
    validationChange;
    /** Emits whenever the tracked value changes. */
    valueChange;
    isValid = true;
    autoValidateActive = false;
    errorMessage = '';
    childEl;
    formEl;
    slotEl;
    currentValue;
    hasInteracted = false;
    validationTimer;
    valueEventsBound = [];
    blurEventsBound = [];
    componentWillLoad() {
        if (!this.schema) {
            throw new Error('<ir-validator> requires a `schema` prop.');
        }
        this.syncAutovalidateFlag(this.autovalidate);
    }
    componentDidLoad() {
        this.slotEl = this.el.shadowRoot?.querySelector('slot');
        this.slotEl?.addEventListener('slotchange', this.handleSlotChange);
        this.initializeChildReference();
        this.attachFormListener();
    }
    disconnectedCallback() {
        this.teardownChildListeners();
        this.detachFormListener();
        this.slotEl?.removeEventListener('slotchange', this.handleSlotChange);
        this.clearValidationTimer();
    }
    async handleSchemaChange() {
        if (this.autoValidateActive && this.hasInteracted) {
            await this.flushValidation();
        }
    }
    async handleAutoValidatePropChange(next) {
        this.syncAutovalidateFlag(next);
        if (this.autoValidateActive) {
            await this.flushValidation();
        }
    }
    handleFormPropChange() {
        this.detachFormListener();
        this.attachFormListener();
    }
    handleValueEventChange(newValue, oldValue) {
        if (newValue === oldValue)
            return;
        this.rebindChildListeners();
    }
    handleBlurEventChange(newValue, oldValue) {
        if (newValue === oldValue)
            return;
        this.rebindChildListeners();
    }
    syncAutovalidateFlag(next) {
        this.autoValidateActive = JSON.parse(String(next ?? false));
    }
    parseEvents(spec) {
        if (!spec)
            return [];
        return spec
            .split(/[\s,]+/)
            .map(ApiClient => ApiClient.trim())
            .filter(Boolean);
    }
    async handleValuePropChange(next, previous) {
        if (Object.is(next, previous))
            return;
        // keep the tracked value in sync with external changes without emitting another change event
        this.updateValue(next, { suppressValidation: true, emitChange: false });
        if (this.autoValidateActive && this.hasInteracted) {
            await this.flushValidation();
        }
    }
    handleSlotChange = () => {
        this.initializeChildReference();
    };
    initializeChildReference() {
        const child = this.pickSingleChild();
        if (child === this.childEl)
            return;
        this.teardownChildListeners();
        if (!child)
            return;
        this.childEl = child;
        this.hasInteracted = false;
        this.registerChildListeners();
        const initialValue = this.readValueFromChild();
        this.updateValue(initialValue, { suppressValidation: !this.autoValidateActive, emitChange: true });
        if (!this.autoValidateActive) {
            this.updateAriaValidity(this.isValid);
        }
    }
    pickSingleChild() {
        const slotChildren = this.slotEl?.assignedElements({ flatten: true }) ?? Array.from(this.el.children);
        const elements = slotChildren.filter(node => node.nodeType === Node.ELEMENT_NODE);
        if (elements.length === 0) {
            console.warn('<ir-validator> requires exactly one child element but found none.');
            return undefined;
        }
        if (elements.length > 1) {
            console.warn(`<ir-validator> requires exactly one child element but found ${elements.length}. Using the first.`);
        }
        return elements[0];
    }
    registerChildListeners() {
        if (!this.childEl)
            return;
        this.unbindChildListeners();
        this.valueEventsBound = this.parseEvents(this.valueEvent);
        this.blurEventsBound = this.parseEvents(this.blurEvent);
        this.valueEventsBound.forEach(eventName => this.childEl.addEventListener(eventName, this.handleValueEvent));
        this.blurEventsBound.forEach(eventName => this.childEl.addEventListener(eventName, this.handleBlurEvent));
    }
    unbindChildListeners() {
        if (!this.childEl)
            return;
        this.valueEventsBound.forEach(eventName => this.childEl.removeEventListener(eventName, this.handleValueEvent));
        this.blurEventsBound.forEach(eventName => this.childEl.removeEventListener(eventName, this.handleBlurEvent));
        this.valueEventsBound = [];
        this.blurEventsBound = [];
    }
    teardownChildListeners() {
        if (this.childEl) {
            this.unbindChildListeners();
            this.childEl = undefined;
        }
        this.clearValidationTimer();
    }
    rebindChildListeners() {
        if (!this.childEl)
            return;
        this.registerChildListeners();
    }
    handleValueEvent = (event) => {
        if (!this.childEl)
            return;
        const nextValue = this.extractEventValue(event);
        this.hasInteracted = true;
        this.updateValue(nextValue);
    };
    handleBlurEvent = async () => {
        if (!this.childEl)
            return;
        this.hasInteracted = true;
        if (this.autoValidateActive) {
            await this.flushValidation();
        }
    };
    extractEventValue(event) {
        if ('detail' in event && event['detail'] && typeof event['detail'] === 'object' && 'value' in event.detail) {
            return event.detail.value;
        }
        const target = event.target;
        if (target && 'value' in target) {
            return target.value;
        }
        return this.readValueFromChild();
    }
    readValueFromChild() {
        if (this.value !== undefined) {
            return this.value;
        }
        if (!this.childEl)
            return undefined;
        if ('value' in this.childEl) {
            return this.childEl.value;
        }
        return this.childEl.getAttribute?.('value');
    }
    updateValue(nextValue, options = {}) {
        const previous = this.currentValue;
        this.currentValue = nextValue;
        if (options.emitChange !== false && !Object.is(previous, nextValue)) {
            this.valueChange.emit({ value: this.currentValue });
        }
        if (!options.suppressValidation && this.autoValidateActive && this.hasInteracted) {
            this.scheduleValidation();
        }
    }
    async validateCurrentValue(forceDisplay = false) {
        if (!this.schema)
            return true;
        const value = this.currentValue ?? this.readValueFromChild();
        this.currentValue = value;
        let result;
        if (this.asyncValidation) {
            result = await this.schema.safeParseAsync(value);
        }
        else {
            result = this.schema.safeParse(value);
        }
        const nextValidity = result.success;
        const previousValidity = this.isValid;
        this.isValid = nextValidity;
        if (!result.success) {
            this.errorMessage = result.error.issues[0]?.message ?? '';
        }
        else {
            this.errorMessage = '';
        }
        const shouldDisplay = forceDisplay || (this.autoValidateActive && this.hasInteracted);
        if (shouldDisplay) {
            this.updateAriaValidity(nextValidity);
            if (previousValidity !== nextValidity) {
                this.emitValidationChange();
            }
        }
        return nextValidity;
    }
    updateAriaValidity(valid) {
        if (!this.childEl)
            return;
        if (valid) {
            this.childEl.removeAttribute('aria-invalid');
        }
        else {
            this.childEl.setAttribute('aria-invalid', 'true');
        }
    }
    emitValidationChange() {
        this.validationChange.emit({ valid: this.isValid, value: this.currentValue });
    }
    attachFormListener() {
        this.formEl = this.resolveFormRef();
        this.formEl?.addEventListener('submit', this.handleFormSubmit, true);
    }
    detachFormListener() {
        this.formEl?.removeEventListener('submit', this.handleFormSubmit, true);
        this.formEl = undefined;
    }
    resolveFormRef() {
        if (typeof document !== 'undefined' && this.form) {
            const provided = document.getElementById(this.form);
            if (provided && provided instanceof HTMLFormElement) {
                return provided;
            }
        }
        return this.el.closest('form');
    }
    handleFormSubmit = async () => {
        this.hasInteracted = true;
        const valid = await this.flushValidation();
        if (!valid && !this.autoValidateActive) {
            this.autoValidateActive = true;
        }
    };
    async scheduleValidation() {
        // this.clearValidationTimer();
        // const delay = Number(this.validationDebounce);
        // if (immediate || !isFinite(delay) || delay <= 0) {
        return await this.validateCurrentValue(true);
        // }
        // this.validationTimer = setTimeout(async () => {
        //   this.validationTimer = undefined;
        //   await this.validateCurrentValue(true);
        // }, delay);
        // return this.isValid;
    }
    async flushValidation() {
        return await this.scheduleValidation();
    }
    clearValidationTimer() {
        if (this.validationTimer !== undefined) {
            clearTimeout(this.validationTimer);
            this.validationTimer = undefined;
        }
    }
    render() {
        return (index.h(index.Host, { key: '886ba2e64acbac0eb638f4a19ed0b4200247973c' }, index.h("slot", { key: 'fa31b4de04239242eacddb11de5fb43c1fcf3c3b' }), !this.isValid && this.showErrorMessage && (index.h("span", { key: '51689a53a4cd09ef7ae622ed632742aa4cd450ed', part: "error-message", class: "error-message" }, this.errorMessage))));
    }
    static get watchers() { return {
        "schema": [{
                "handleSchemaChange": 0
            }],
        "autovalidate": [{
                "handleAutoValidatePropChange": 0
            }],
        "form": [{
                "handleFormPropChange": 0
            }],
        "valueEvent": [{
                "handleValueEventChange": 0
            }],
        "blurEvent": [{
                "handleBlurEventChange": 0
            }],
        "value": [{
                "handleValuePropChange": 0
            }]
    }; }
};
__decorate([
    debounce.Debounce(300)
], IrValidator.prototype, "scheduleValidation", null);
IrValidator.style = irValidatorCss();

exports.ir_air_date_picker = IrAirDatePicker;
exports.ir_city_editor_drawer = IrCityEditorDrawer;
exports.ir_city_pois_table = IrCityPoisTable;
exports.ir_common = IrCommon;
exports.ir_coordinate_fields = IrCoordinateFields;
exports.ir_countries = IrCountries;
exports.ir_countries_table = IrCountriesTable;
exports.ir_country_cities_table = IrCountryCitiesTable;
exports.ir_country_editor_drawer = IrCountryEditorDrawer;
exports.ir_country_editor_form = IrCountryEditorForm;
exports.ir_country_marketplaces_table = IrCountryMarketplacesTable;
exports.ir_custom_button = IrCustomButton;
exports.ir_date_select = IrDateSelect;
exports.ir_dialog = IrDialog;
exports.ir_drawer = IrDrawer;
exports.ir_editable_cell = IrEditableCell;
exports.ir_empty_state = IrEmptyState;
exports.ir_input = IrInput;
exports.ir_interceptor = IrInterceptor;
exports.ir_loading_screen = IrLoadingScreen;
exports.ir_marketplace_link_dialog = IrMarketplaceLinkDialog;
exports.ir_otp = IrOtp;
exports.ir_otp_modal = IrOtpModal;
exports.ir_page = IrPage;
exports.ir_pagination = IrPagination;
exports.ir_poi_editor_dialog = IrPoiEditorDialog;
exports.ir_removal_dialog = IrRemovalDialog;
exports.ir_spinner = IrSpinner;
exports.ir_toast = IrToast;
exports.ir_toast_item = IrToastItem;
exports.ir_toast_provider = IrToastProvider;
exports.ir_validator = IrValidator;
