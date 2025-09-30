!function(){function e(t){return e="function"==typeof Symbol&&"symbol"==typeof Symbol.iterator?function(e){return typeof e}:function(e){return e&&"function"==typeof Symbol&&e.constructor===Symbol&&e!==Symbol.prototype?"symbol":typeof e},e(t)}function t(e,t,r,i){var s=n(a(1&i?e.prototype:e),t,r);return 2&i&&"function"==typeof s?function(e){return s.apply(r,e)}:s}function n(){return n="undefined"!=typeof Reflect&&Reflect.get?Reflect.get.bind():function(e,t,n){var r=function(e,t){for(;!{}.hasOwnProperty.call(e,t)&&null!==(e=a(e)););return e}(e,t);if(r){var i=Object.getOwnPropertyDescriptor(r,t);return i.get?i.get.call(arguments.length<3?e:n):i.value}},n.apply(null,arguments)}function r(t,n,r){return n=a(n),function(t,n){if(n&&("object"==e(n)||"function"==typeof n))return n;if(void 0!==n)throw new TypeError("Derived constructors may only return object or undefined");return function(e){if(void 0===e)throw new ReferenceError("this hasn't been initialised - super() hasn't been called");return e}(t)}(t,i()?Reflect.construct(n,r||[],a(t).constructor):n.apply(t,r))}function i(){try{var e=!Boolean.prototype.valueOf.call(Reflect.construct(Boolean,[],(function(){})))}catch(e){}return(i=function(){return!!e})()}function a(e){return a=Object.setPrototypeOf?Object.getPrototypeOf.bind():function(e){return e.__proto__||Object.getPrototypeOf(e)},a(e)}function s(e,t){if("function"!=typeof t&&null!==t)throw new TypeError("Super expression must either be null or a function");e.prototype=Object.create(t&&t.prototype,{constructor:{value:e,writable:!0,configurable:!0}}),Object.defineProperty(e,"prototype",{writable:!1}),t&&o(e,t)}function o(e,t){return o=Object.setPrototypeOf?Object.setPrototypeOf.bind():function(e,t){return e.__proto__=t,e},o(e,t)}function u(){"use strict";/*! regenerator-runtime -- Copyright (c) 2014-present, Facebook, Inc. -- license (MIT): https://github.com/facebook/regenerator/blob/main/LICENSE */u=function(){return n};var t,n={},r=Object.prototype,i=r.hasOwnProperty,a=Object.defineProperty||function(e,t,n){e[t]=n.value},s="function"==typeof Symbol?Symbol:{},o=s.iterator||"@@iterator",c=s.asyncIterator||"@@asyncIterator",l=s.toStringTag||"@@toStringTag";function p(e,t,n){return Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}),e[t]}try{p({},"")}catch(t){p=function(e,t,n){return e[t]=n}}function h(e,t,n,r){var i=t&&t.prototype instanceof g?t:g,s=Object.create(i.prototype),o=new C(r||[]);return a(s,"_invoke",{value:S(e,n,o)}),s}function f(e,t,n){try{return{type:"normal",arg:e.call(t,n)}}catch(e){return{type:"throw",arg:e}}}n.wrap=h;var d="suspendedStart",v="suspendedYield",m="executing",k="completed",y={};function g(){}function w(){}function b(){}var I={};p(I,o,(function(){return this}));var x=Object.getPrototypeOf,_=x&&x(x(A([])));_&&_!==r&&i.call(_,o)&&(I=_);var E=b.prototype=g.prototype=Object.create(I);function T(e){["next","throw","return"].forEach((function(t){p(e,t,(function(e){return this._invoke(t,e)}))}))}function R(t,n){function r(a,s,o,u){var c=f(t[a],t,s);if("throw"!==c.type){var l=c.arg,p=l.value;return p&&"object"==e(p)&&i.call(p,"__await")?n.resolve(p.__await).then((function(e){r("next",e,o,u)}),(function(e){r("throw",e,o,u)})):n.resolve(p).then((function(e){l.value=e,o(l)}),(function(e){return r("throw",e,o,u)}))}u(c.arg)}var s;a(this,"_invoke",{value:function(e,t){function i(){return new n((function(n,i){r(e,t,n,i)}))}return s=s?s.then(i,i):i()}})}function S(e,n,r){var i=d;return function(a,s){if(i===m)throw Error("Generator is already running");if(i===k){if("throw"===a)throw s;return{value:t,done:!0}}for(r.method=a,r.arg=s;;){var o=r.delegate;if(o){var u=P(o,r);if(u){if(u===y)continue;return u}}if("next"===r.method)r.sent=r._sent=r.arg;else if("throw"===r.method){if(i===d)throw i=k,r.arg;r.dispatchException(r.arg)}else"return"===r.method&&r.abrupt("return",r.arg);i=m;var c=f(e,n,r);if("normal"===c.type){if(i=r.done?k:v,c.arg===y)continue;return{value:c.arg,done:r.done}}"throw"===c.type&&(i=k,r.method="throw",r.arg=c.arg)}}}function P(e,n){var r=n.method,i=e.iterator[r];if(i===t)return n.delegate=null,"throw"===r&&e.iterator.return&&(n.method="return",n.arg=t,P(e,n),"throw"===n.method)||"return"!==r&&(n.method="throw",n.arg=new TypeError("The iterator does not provide a '"+r+"' method")),y;var a=f(i,e.iterator,n.arg);if("throw"===a.type)return n.method="throw",n.arg=a.arg,n.delegate=null,y;var s=a.arg;return s?s.done?(n[e.resultName]=s.value,n.next=e.nextLoc,"return"!==n.method&&(n.method="next",n.arg=t),n.delegate=null,y):s:(n.method="throw",n.arg=new TypeError("iterator result is not an object"),n.delegate=null,y)}function O(e){var t={tryLoc:e[0]};1 in e&&(t.catchLoc=e[1]),2 in e&&(t.finallyLoc=e[2],t.afterLoc=e[3]),this.tryEntries.push(t)}function N(e){var t=e.completion||{};t.type="normal",delete t.arg,e.completion=t}function C(e){this.tryEntries=[{tryLoc:"root"}],e.forEach(O,this),this.reset(!0)}function A(n){if(n||""===n){var r=n[o];if(r)return r.call(n);if("function"==typeof n.next)return n;if(!isNaN(n.length)){var a=-1,s=function e(){for(;++a<n.length;)if(i.call(n,a))return e.value=n[a],e.done=!1,e;return e.value=t,e.done=!0,e};return s.next=s}}throw new TypeError(e(n)+" is not iterable")}return w.prototype=b,a(E,"constructor",{value:b,configurable:!0}),a(b,"constructor",{value:w,configurable:!0}),w.displayName=p(b,l,"GeneratorFunction"),n.isGeneratorFunction=function(e){var t="function"==typeof e&&e.constructor;return!!t&&(t===w||"GeneratorFunction"===(t.displayName||t.name))},n.mark=function(e){return Object.setPrototypeOf?Object.setPrototypeOf(e,b):(e.__proto__=b,p(e,l,"GeneratorFunction")),e.prototype=Object.create(E),e},n.awrap=function(e){return{__await:e}},T(R.prototype),p(R.prototype,c,(function(){return this})),n.AsyncIterator=R,n.async=function(e,t,r,i,a){void 0===a&&(a=Promise);var s=new R(h(e,t,r,i),a);return n.isGeneratorFunction(t)?s:s.next().then((function(e){return e.done?e.value:s.next()}))},T(E),p(E,l,"Generator"),p(E,o,(function(){return this})),p(E,"toString",(function(){return"[object Generator]"})),n.keys=function(e){var t=Object(e),n=[];for(var r in t)n.push(r);return n.reverse(),function e(){for(;n.length;){var r=n.pop();if(r in t)return e.value=r,e.done=!1,e}return e.done=!0,e}},n.values=A,C.prototype={constructor:C,reset:function(e){if(this.prev=0,this.next=0,this.sent=this._sent=t,this.done=!1,this.delegate=null,this.method="next",this.arg=t,this.tryEntries.forEach(N),!e)for(var n in this)"t"===n.charAt(0)&&i.call(this,n)&&!isNaN(+n.slice(1))&&(this[n]=t)},stop:function(){this.done=!0;var e=this.tryEntries[0].completion;if("throw"===e.type)throw e.arg;return this.rval},dispatchException:function(e){if(this.done)throw e;var n=this;function r(r,i){return o.type="throw",o.arg=e,n.next=r,i&&(n.method="next",n.arg=t),!!i}for(var a=this.tryEntries.length-1;a>=0;--a){var s=this.tryEntries[a],o=s.completion;if("root"===s.tryLoc)return r("end");if(s.tryLoc<=this.prev){var u=i.call(s,"catchLoc"),c=i.call(s,"finallyLoc");if(u&&c){if(this.prev<s.catchLoc)return r(s.catchLoc,!0);if(this.prev<s.finallyLoc)return r(s.finallyLoc)}else if(u){if(this.prev<s.catchLoc)return r(s.catchLoc,!0)}else{if(!c)throw Error("try statement without catch or finally");if(this.prev<s.finallyLoc)return r(s.finallyLoc)}}}},abrupt:function(e,t){for(var n=this.tryEntries.length-1;n>=0;--n){var r=this.tryEntries[n];if(r.tryLoc<=this.prev&&i.call(r,"finallyLoc")&&this.prev<r.finallyLoc){var a=r;break}}a&&("break"===e||"continue"===e)&&a.tryLoc<=t&&t<=a.finallyLoc&&(a=null);var s=a?a.completion:{};return s.type=e,s.arg=t,a?(this.method="next",this.next=a.finallyLoc,y):this.complete(s)},complete:function(e,t){if("throw"===e.type)throw e.arg;return"break"===e.type||"continue"===e.type?this.next=e.arg:"return"===e.type?(this.rval=this.arg=e.arg,this.method="return",this.next="end"):"normal"===e.type&&t&&(this.next=t),y},finish:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var n=this.tryEntries[t];if(n.finallyLoc===e)return this.complete(n.completion,n.afterLoc),N(n),y}},catch:function(e){for(var t=this.tryEntries.length-1;t>=0;--t){var n=this.tryEntries[t];if(n.tryLoc===e){var r=n.completion;if("throw"===r.type){var i=r.arg;N(n)}return i}}throw Error("illegal catch attempt")},delegateYield:function(e,n,r){return this.delegate={iterator:A(e),resultName:n,nextLoc:r},"next"===this.method&&(this.arg=t),y}},n}function c(e,t){return function(e){if(Array.isArray(e))return e}(e)||function(e,t){var n=null==e?null:"undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(null!=n){var r,i,a,s,o=[],u=!0,c=!1;try{if(a=(n=n.call(e)).next,0===t){if(Object(n)!==n)return;u=!1}else for(;!(u=(r=a.call(n)).done)&&(o.push(r.value),o.length!==t);u=!0);}catch(e){c=!0,i=e}finally{try{if(!u&&null!=n.return&&(s=n.return(),Object(s)!==s))return}finally{if(c)throw i}}return o}}(e,t)||k(e,t)||function(){throw new TypeError("Invalid attempt to destructure non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function l(e,t){var n="undefined"!=typeof Symbol&&e[Symbol.iterator]||e["@@iterator"];if(!n){if(Array.isArray(e)||(n=k(e))||t&&e&&"number"==typeof e.length){n&&(e=n);var r=0,i=function(){};return{s:i,n:function(){return r>=e.length?{done:!0}:{done:!1,value:e[r++]}},e:function(e){throw e},f:i}}throw new TypeError("Invalid attempt to iterate non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}var a,s=!0,o=!1;return{s:function(){n=n.call(e)},n:function(){var e=n.next();return s=e.done,e},e:function(e){o=!0,a=e},f:function(){try{s||null==n.return||n.return()}finally{if(o)throw a}}}}function p(e,t,n,r,i,a,s){try{var o=e[a](s),u=o.value}catch(e){return void n(e)}o.done?t(u):Promise.resolve(u).then(r,i)}function h(e){return function(){var t=this,n=arguments;return new Promise((function(r,i){var a=e.apply(t,n);function s(e){p(a,r,i,s,o,"next",e)}function o(e){p(a,r,i,s,o,"throw",e)}s(void 0)}))}}function f(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}function d(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,"value"in r&&(r.writable=!0),Object.defineProperty(e,w(r.key),r)}}function v(e,t,n){return t&&d(e.prototype,t),n&&d(e,n),Object.defineProperty(e,"prototype",{writable:!1}),e}function m(e){return function(e){if(Array.isArray(e))return y(e)}(e)||function(e){if("undefined"!=typeof Symbol&&null!=e[Symbol.iterator]||null!=e["@@iterator"])return Array.from(e)}(e)||k(e)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function k(e,t){if(e){if("string"==typeof e)return y(e,t);var n={}.toString.call(e).slice(8,-1);return"Object"===n&&e.constructor&&(n=e.constructor.name),"Map"===n||"Set"===n?Array.from(e):"Arguments"===n||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(n)?y(e,t):void 0}}function y(e,t){(null==t||t>e.length)&&(t=e.length);for(var n=0,r=Array(t);n<t;n++)r[n]=e[n];return r}function g(e,t,n){return(t=w(t))in e?Object.defineProperty(e,t,{value:n,enumerable:!0,configurable:!0,writable:!0}):e[t]=n,e}function w(t){var n=function(t,n){if("object"!=e(t)||!t)return t;var r=t[Symbol.toPrimitive];if(void 0!==r){var i=r.call(t,n||"default");if("object"!=e(i))return i;throw new TypeError("@@toPrimitive must return a primitive value.")}return("string"===n?String:Number)(t)}(t,"string");return"symbol"==e(n)?n:n+""}System.register(["./main-legacy-6934cXfb.js"],(function(n,i){"use strict";var a,o,p,d,k,y,w,b,I,x,_,E,T,R,S,P,O,N,C,A,L,U,D,M,V,j,F,W,H,G,z;return{setters:[function(e){a=e.q,o=e._,p=e.s,d=e.t,k=e.u,y=e.v,w=e.x,b=e.y,I=e.z,x=e.A,_=e.B,E=e.F,T=e.C,R=e.E,S=e.D,P=e.G,O=e.H,N=e.I,C=e.J,A=e.S,L=e.L,U=e.M,D=e.N,M=e.O,V=e.P,j=e.Q,F=e.R,W=e.T,H=e.W,G=e.U,z=e.V}],execute:function(){var i;function K(){return g({},"dependent-sdk-initialized-before-auth","Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK.")}var q=K,B=new R("auth","Firebase",K()),J=new U("@firebase/auth");function Y(e){if(J.logLevel<=D.WARN){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];J.warn.apply(J,["Auth (".concat(A,"): ").concat(e)].concat(n))}}function X(e){if(J.logLevel<=D.ERROR){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];J.error.apply(J,["Auth (".concat(A,"): ").concat(e)].concat(n))}}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Q(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];throw ne.apply(void 0,[e].concat(n))}function Z(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];return ne.apply(void 0,[e].concat(n))}function $(e,t,n){var r=Object.assign(Object.assign({},q()),g({},t,n));return new R("auth","Firebase",r).create(t,{appName:e.name})}function ee(e){return $(e,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function te(e,t,n){if(!(t instanceof n))throw n.name!==t.constructor.name&&Q(e,"argument-error"),$(e,"argument-error","Type of ".concat(t.constructor.name," does not match expected instance.")+"Did you pass a reference from a different Auth SDK?")}function ne(e){for(var t=arguments.length,n=new Array(t>1?t-1:0),r=1;r<t;r++)n[r-1]=arguments[r];if("string"!=typeof e){var i,a=n[0],s=m(n.slice(1));return s[0]&&(s[0].appName=e.name),(i=e._errorFactory).create.apply(i,[a].concat(m(s)))}return B.create.apply(B,[e].concat(n))}function re(e,t){if(!e){for(var n=arguments.length,r=new Array(n>2?n-2:0),i=2;i<n;i++)r[i-2]=arguments[i];throw ne.apply(void 0,[t].concat(r))}}function ie(e){var t="INTERNAL ASSERTION FAILED: "+e;throw X(t),new Error(t)}function ae(e,t){e||ie(t)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function se(){var e;return"undefined"!=typeof self&&(null===(e=self.location)||void 0===e?void 0:e.href)||""}function oe(){return"http:"===ue()||"https:"===ue()}function ue(){var e;return"undefined"!=typeof self&&(null===(e=self.location)||void 0===e?void 0:e.protocol)||null}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
var ce=function(){return v((function e(t,n){f(this,e),this.shortDelay=t,this.longDelay=n,ae(n>t,"Short delay should be less than long delay!"),this.isMobile=S()||P()}),[{key:"get",value:function(){return"undefined"!=typeof navigator&&navigator&&"onLine"in navigator&&"boolean"==typeof navigator.onLine&&(oe()||L()||"connection"in navigator)&&!navigator.onLine?Math.min(5e3,this.shortDelay):this.isMobile?this.longDelay:this.shortDelay}}])}();
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function le(e,t){ae(e.emulator,"Emulator should always be set here");var n=e.emulator.url;return t?"".concat(n).concat(t.startsWith("/")?t.slice(1):t):n}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */var pe=function(){return v((function e(){f(this,e)}),null,[{key:"initialize",value:function(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}},{key:"fetch",value:function(e){function t(){return e.apply(this,arguments)}return t.toString=function(){return e.toString()},t}((function(){return this.fetchImpl?this.fetchImpl:"undefined"!=typeof self&&"fetch"in self?self.fetch:"undefined"!=typeof globalThis&&globalThis.fetch?globalThis.fetch:"undefined"!=typeof fetch?fetch:void ie("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}))},{key:"headers",value:function(){return this.headersImpl?this.headersImpl:"undefined"!=typeof self&&"Headers"in self?self.Headers:"undefined"!=typeof globalThis&&globalThis.Headers?globalThis.Headers:"undefined"!=typeof Headers?Headers:void ie("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}},{key:"response",value:function(){return this.responseImpl?this.responseImpl:"undefined"!=typeof self&&"Response"in self?self.Response:"undefined"!=typeof globalThis&&globalThis.Response?globalThis.Response:"undefined"!=typeof Response?Response:void ie("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}])}(),he=(g(g(g(g(g(g(g(g(g(g(i={},"CREDENTIAL_MISMATCH","custom-token-mismatch"),"MISSING_CUSTOM_TOKEN","internal-error"),"INVALID_IDENTIFIER","invalid-email"),"MISSING_CONTINUE_URI","internal-error"),"INVALID_PASSWORD","wrong-password"),"MISSING_PASSWORD","missing-password"),"INVALID_LOGIN_CREDENTIALS","invalid-credential"),"EMAIL_EXISTS","email-already-in-use"),"PASSWORD_LOGIN_DISABLED","operation-not-allowed"),"INVALID_IDP_RESPONSE","invalid-credential"),g(g(g(g(g(g(g(g(g(g(i,"INVALID_PENDING_TOKEN","invalid-credential"),"FEDERATED_USER_ID_ALREADY_LINKED","credential-already-in-use"),"MISSING_REQ_TYPE","internal-error"),"EMAIL_NOT_FOUND","user-not-found"),"RESET_PASSWORD_EXCEED_LIMIT","too-many-requests"),"EXPIRED_OOB_CODE","expired-action-code"),"INVALID_OOB_CODE","invalid-action-code"),"MISSING_OOB_CODE","internal-error"),"CREDENTIAL_TOO_OLD_LOGIN_AGAIN","requires-recent-login"),"INVALID_ID_TOKEN","invalid-user-token"),g(g(g(g(g(g(g(g(g(g(i,"TOKEN_EXPIRED","user-token-expired"),"USER_NOT_FOUND","user-token-expired"),"TOO_MANY_ATTEMPTS_TRY_LATER","too-many-requests"),"PASSWORD_DOES_NOT_MEET_REQUIREMENTS","password-does-not-meet-requirements"),"INVALID_CODE","invalid-verification-code"),"INVALID_SESSION_INFO","invalid-verification-id"),"INVALID_TEMPORARY_PROOF","invalid-credential"),"MISSING_SESSION_INFO","missing-verification-id"),"SESSION_EXPIRED","code-expired"),"MISSING_ANDROID_PACKAGE_NAME","missing-android-pkg-name"),g(g(g(g(g(g(g(g(g(g(i,"UNAUTHORIZED_DOMAIN","unauthorized-continue-uri"),"INVALID_OAUTH_CLIENT_ID","invalid-oauth-client-id"),"ADMIN_ONLY_OPERATION","admin-restricted-operation"),"INVALID_MFA_PENDING_CREDENTIAL","invalid-multi-factor-session"),"MFA_ENROLLMENT_NOT_FOUND","multi-factor-info-not-found"),"MISSING_MFA_ENROLLMENT_ID","missing-multi-factor-info"),"MISSING_MFA_PENDING_CREDENTIAL","missing-multi-factor-session"),"SECOND_FACTOR_EXISTS","second-factor-already-in-use"),"SECOND_FACTOR_LIMIT_EXCEEDED","maximum-second-factor-count-exceeded"),"BLOCKING_FUNCTION_ERROR_RESPONSE","internal-error"),g(g(g(g(g(g(g(g(i,"RECAPTCHA_NOT_ENABLED","recaptcha-not-enabled"),"MISSING_RECAPTCHA_TOKEN","missing-recaptcha-token"),"INVALID_RECAPTCHA_TOKEN","invalid-recaptcha-token"),"INVALID_RECAPTCHA_ACTION","invalid-recaptcha-action"),"MISSING_CLIENT_TYPE","missing-client-type"),"MISSING_RECAPTCHA_VERSION","missing-recaptcha-version"),"INVALID_RECAPTCHA_VERSION","invalid-recaptcha-version"),"INVALID_REQ_TYPE","invalid-req-type")),fe=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],de=new ce(3e4,6e4);
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function ve(e,t){return e.tenantId&&!t.tenantId?Object.assign(Object.assign({},t),{tenantId:e.tenantId}):t}function me(e,t,n,r){return ke.apply(this,arguments)}function ke(){return ke=h(u().mark((function e(t,n,r,i){var a,s=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=s.length>4&&void 0!==s[4]?s[4]:{},e.abrupt("return",ye(t,a,h(u().mark((function e(){var a,s,o,c,l;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a={},s={},i&&("GET"===n?s=i:a={body:JSON.stringify(i)}),o=I(Object.assign({key:t.config.apiKey},s)).slice(1),e.next=6,t._getAdditionalHeaders();case 6:return(c=e.sent)["Content-Type"]="application/json",t.languageCode&&(c["X-Firebase-Locale"]=t.languageCode),l=Object.assign({method:n,headers:c},a),M()||(l.referrerPolicy="no-referrer"),e.t0=pe.fetch(),e.next=14,Ie(t,t.config.apiHost,r,o);case 14:return e.t1=e.sent,e.t2=l,e.abrupt("return",(0,e.t0)(e.t1,e.t2));case 17:case"end":return e.stop()}}),e)})))));case 2:case"end":return e.stop()}}),e)}))),ke.apply(this,arguments)}function ye(e,t,n){return ge.apply(this,arguments)}function ge(){return(ge=h(u().mark((function e(t,n,r){var i,a,s,o,l,p,h,f,d,v;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t._canInitEmulator=!1,i=Object.assign(Object.assign({},he),n),e.prev=2,a=new Ee(t),e.next=6,Promise.race([r(),a.promise]);case 6:return s=e.sent,a.clearNetworkTimeout(),e.next=10,s.json();case 10:if(!("needConfirmation"in(o=e.sent))){e.next=13;break}throw Te(t,"account-exists-with-different-credential",o);case 13:if(!s.ok||"errorMessage"in o){e.next=17;break}return e.abrupt("return",o);case 17:if(l=s.ok?o.errorMessage:o.error.message,p=l.split(" : "),h=c(p,2),f=h[0],d=h[1],"FEDERATED_USER_ID_ALREADY_LINKED"!==f){e.next=23;break}throw Te(t,"credential-already-in-use",o);case 23:if("EMAIL_EXISTS"!==f){e.next=27;break}throw Te(t,"email-already-in-use",o);case 27:if("USER_DISABLED"!==f){e.next=29;break}throw Te(t,"user-disabled",o);case 29:if(v=i[f]||f.toLowerCase().replace(/[_\s]+/g,"-"),!d){e.next=34;break}throw $(t,v,d);case 34:Q(t,v);case 35:e.next=42;break;case 37:if(e.prev=37,e.t0=e.catch(2),!(e.t0 instanceof E)){e.next=41;break}throw e.t0;case 41:Q(t,"network-request-failed",{message:String(e.t0)});case 42:case"end":return e.stop()}}),e,null,[[2,37]])})))).apply(this,arguments)}function we(e,t,n,r){return be.apply(this,arguments)}function be(){return be=h(u().mark((function e(t,n,r,i){var a,s,o=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return a=o.length>4&&void 0!==o[4]?o[4]:{},e.next=3,me(t,n,r,i,a);case 3:return"mfaPendingCredential"in(s=e.sent)&&Q(t,"multi-factor-auth-required",{_serverResponse:s}),e.abrupt("return",s);case 6:case"end":return e.stop()}}),e)}))),be.apply(this,arguments)}function Ie(e,t,n,r){return xe.apply(this,arguments)}function xe(){return(xe=h(u().mark((function e(t,n,r,i){var a,s,o,c;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a="".concat(n).concat(r,"?").concat(i),o=(s=t).config.emulator?le(t.config,a):"".concat(t.config.apiScheme,"://").concat(a),!fe.includes(r)){e.next=9;break}return e.next=6,s._persistenceManagerAvailable;case 6:if("COOKIE"!==s._getPersistenceType()){e.next=9;break}return c=s._getPersistence(),e.abrupt("return",c._getFinalTarget(o).toString());case 9:return e.abrupt("return",o);case 10:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function _e(e){switch(e){case"ENFORCE":return"ENFORCE";case"AUDIT":return"AUDIT";case"OFF":return"OFF";default:return"ENFORCEMENT_STATE_UNSPECIFIED"}}var Ee=function(){return v((function e(t){var n=this;f(this,e),this.auth=t,this.timer=null,this.promise=new Promise((function(e,t){n.timer=setTimeout((function(){return t(Z(n.auth,"network-request-failed"))}),de.get())}))}),[{key:"clearNetworkTimeout",value:function(){clearTimeout(this.timer)}}])}();function Te(e,t,n){var r={appName:e.name};n.email&&(r.email=n.email),n.phoneNumber&&(r.phoneNumber=n.phoneNumber);var i=Z(e,t,r);return i.customData._tokenResponse=n,i}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Re(e){return void 0!==e&&void 0!==e.getResponse}function Se(e){return void 0!==e&&void 0!==e.enterprise}var Pe=function(){return v((function e(t){if(f(this,e),this.siteKey="",this.recaptchaEnforcementState=[],void 0===t.recaptchaKey)throw new Error("recaptchaKey undefined");this.siteKey=t.recaptchaKey.split("/")[3],this.recaptchaEnforcementState=t.recaptchaEnforcementState}),[{key:"getProviderEnforcementState",value:function(e){if(!this.recaptchaEnforcementState||0===this.recaptchaEnforcementState.length)return null;var t,n=l(this.recaptchaEnforcementState);try{for(n.s();!(t=n.n()).done;){var r=t.value;if(r.provider&&r.provider===e)return _e(r.enforcementState)}}catch(i){n.e(i)}finally{n.f()}return null}},{key:"isProviderEnabled",value:function(e){return"ENFORCE"===this.getProviderEnforcementState(e)||"AUDIT"===this.getProviderEnforcementState(e)}},{key:"isAnyProviderEnabled",value:function(){return this.isProviderEnabled("EMAIL_PASSWORD_PROVIDER")||this.isProviderEnabled("PHONE_PROVIDER")}}])}();
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Oe(e){return Ne.apply(this,arguments)}function Ne(){return(Ne=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,me(t,"GET","/v1/recaptchaParams");case 2:if(e.t0=e.sent.recaptchaSiteKey,e.t0){e.next=5;break}e.t0="";case 5:return e.abrupt("return",e.t0);case 6:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Ce(e,t){return Ae.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Ae(){return(Ae=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",me(t,"GET","/v2/recaptchaConfig",ve(t,n)));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Le(e,t){return Ue.apply(this,arguments)}function Ue(){return(Ue=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",me(t,"POST","/v1/accounts:delete",n));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function De(e,t){return Me.apply(this,arguments)}function Me(){return(Me=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",me(t,"POST","/v1/accounts:update",n));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Ve(e,t){return je.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function je(){return(je=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",me(t,"POST","/v1/accounts:lookup",n));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Fe(e){if(e)try{var t=new Date(Number(e));if(!isNaN(t.getTime()))return t.toUTCString()}catch(n){}}function We(){return We=h(u().mark((function t(n){var r,i,a,s,o,c,l=arguments;return u().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=l.length>1&&void 0!==l[1]&&l[1],i=k(n),t.next=4,i.getIdToken(r);case 4:return a=t.sent,re((s=Ge(a))&&s.exp&&s.auth_time&&s.iat,i.auth,"internal-error"),o="object"===e(s.firebase)?s.firebase:void 0,c=null==o?void 0:o.sign_in_provider,t.abrupt("return",{claims:s,token:a,authTime:Fe(He(s.auth_time)),issuedAtTime:Fe(He(s.iat)),expirationTime:Fe(He(s.exp)),signInProvider:c||null,signInSecondFactor:(null==o?void 0:o.sign_in_second_factor)||null});case 10:case"end":return t.stop()}}),t)}))),We.apply(this,arguments)}function He(e){return 1e3*Number(e)}function Ge(e){var t=c(e.split("."),3),n=t[0],r=t[1],i=t[2];if(void 0===n||void 0===r||void 0===i)return X("JWT malformed, contained fewer than 3 sections"),null;try{var a=O(r);return a?JSON.parse(a):(X("Failed to decode base64 JWT payload"),null)}catch(s){return X("Caught error parsing JWT payload as JSON",null==s?void 0:s.toString()),null}}function ze(e){var t=Ge(e);return re(t,"internal-error"),re(void 0!==t.exp,"internal-error"),re(void 0!==t.iat,"internal-error"),Number(t.exp)-Number(t.iat)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Ke(e,t){return qe.apply(this,arguments)}function qe(){return qe=h(u().mark((function e(t,n){var r=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(r.length>2&&void 0!==r[2]&&r[2])){e.next=3;break}return e.abrupt("return",n);case 3:return e.prev=3,e.next=6,n;case 6:return e.abrupt("return",e.sent);case 9:if(e.prev=9,e.t0=e.catch(3),!(e.t0 instanceof E&&(i=e.t0,a=void 0,a=i.code,a==="auth/".concat("user-disabled")||a==="auth/".concat("user-token-expired")))){e.next=15;break}if(t.auth.currentUser!==t){e.next=15;break}return e.next=15,t.auth.signOut();case 15:throw e.t0;case 16:case"end":return e.stop()}var i,a;
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */}),e,null,[[3,9]])}))),qe.apply(this,arguments)}var Be=function(){return v((function e(t){f(this,e),this.user=t,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4}),[{key:"_start",value:function(){this.isRunning||(this.isRunning=!0,this.schedule())}},{key:"_stop",value:function(){this.isRunning&&(this.isRunning=!1,null!==this.timerId&&clearTimeout(this.timerId))}},{key:"getInterval",value:function(e){var t;if(e){var n=this.errorBackoff;return this.errorBackoff=Math.min(2*this.errorBackoff,96e4),n}this.errorBackoff=3e4;var r=(null!==(t=this.user.stsTokenManager.expirationTime)&&void 0!==t?t:0)-Date.now()-3e5;return Math.max(0,r)}},{key:"schedule",value:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]&&arguments[0];if(this.isRunning){var n=this.getInterval(t);this.timerId=setTimeout(h(u().mark((function t(){return u().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.iteration();case 2:case"end":return t.stop()}}),t)}))),n)}}},{key:"iteration",value:(e=h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,this.user.getIdToken(!0);case 3:e.next=9;break;case 5:return e.prev=5,e.t0=e.catch(0),(null===e.t0||void 0===e.t0?void 0:e.t0.code)==="auth/".concat("network-request-failed")&&this.schedule(!0),e.abrupt("return");case 9:this.schedule();case 10:case"end":return e.stop()}}),e,this,[[0,5]])}))),function(){return e.apply(this,arguments)})}]);var e}(),Je=function(){return v((function e(t,n){f(this,e),this.createdAt=t,this.lastLoginAt=n,this._initializeTime()}),[{key:"_initializeTime",value:function(){this.lastSignInTime=Fe(this.lastLoginAt),this.creationTime=Fe(this.createdAt)}},{key:"_copy",value:function(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}},{key:"toJSON",value:function(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}])}();
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
/**
             * @license
             * Copyright 2019 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
function Ye(e){return Xe.apply(this,arguments)}function Xe(){return(Xe=h(u().mark((function e(t){var n,r,i,a,s,o,c,l,p,h,f;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.auth,e.next=3,t.getIdToken();case 3:return i=e.sent,e.next=6,Ke(t,Ve(r,{idToken:i}));case 6:re(null==(a=e.sent)?void 0:a.users.length,r,"internal-error"),s=a.users[0],t._notifyReloadListener(s),o=(null===(n=s.providerUserInfo)||void 0===n?void 0:n.length)?et(s.providerUserInfo):[],c=$e(t.providerData,o),l=t.isAnonymous,p=!(t.email&&s.passwordHash||(null==c?void 0:c.length)),h=!!l&&p,f={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:c,metadata:new Je(s.createdAt,s.lastLoginAt),isAnonymous:h},Object.assign(t,f);case 17:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Qe(e){return Ze.apply(this,arguments)}function Ze(){return(Ze=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=k(t),e.next=3,Ye(n);case 3:return e.next=5,n.auth._persistUserIfCurrent(n);case 5:n.auth._notifyListenersIfCurrent(n);case 6:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function $e(e,t){var n=e.filter((function(e){return!t.some((function(t){return t.providerId===e.providerId}))}));return[].concat(m(n),m(t))}function et(e){return e.map((function(e){var t=e.providerId,n=b(e,["providerId"]);return{providerId:t,uid:n.rawId||"",displayName:n.displayName||null,email:n.email||null,phoneNumber:n.phoneNumber||null,photoURL:n.photoUrl||null}}))}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function tt(e,t){return nt.apply(this,arguments)}function nt(){return(nt=h(u().mark((function e(t,n){var r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,ye(t,{},h(u().mark((function e(){var r,i,a,s,o,c;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=I({grant_type:"refresh_token",refresh_token:n}).slice(1),i=t.config,a=i.tokenApiHost,s=i.apiKey,e.next=4,Ie(t,a,"/v1/token","key=".concat(s));case 4:return o=e.sent,e.next=7,t._getAdditionalHeaders();case 7:return(c=e.sent)["Content-Type"]="application/x-www-form-urlencoded",e.abrupt("return",pe.fetch()(o,{method:"POST",headers:c,body:r}));case 10:case"end":return e.stop()}}),e)}))));case 2:return r=e.sent,e.abrupt("return",{accessToken:r.access_token,expiresIn:r.expires_in,refreshToken:r.refresh_token});case 4:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function rt(e,t){return it.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function it(){return(it=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",me(t,"POST","/v2/accounts:revokeToken",ve(t,n)));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var at=function(){function e(){f(this,e),this.refreshToken=null,this.accessToken=null,this.expirationTime=null}return v(e,[{key:"isExpired",get:function(){return!this.expirationTime||Date.now()>this.expirationTime-3e4}},{key:"updateFromServerResponse",value:function(e){re(e.idToken,"internal-error"),re(void 0!==e.idToken,"internal-error"),re(void 0!==e.refreshToken,"internal-error");var t="expiresIn"in e&&void 0!==e.expiresIn?Number(e.expiresIn):ze(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}},{key:"updateFromIdToken",value:function(e){re(0!==e.length,"internal-error");var t=ze(e);this.updateTokensAndExpiration(e,null,t)}},{key:"getToken",value:(n=h(u().mark((function e(t){var n=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n.length>1&&void 0!==n[1]&&n[1]||!this.accessToken||this.isExpired){e.next=3;break}return e.abrupt("return",this.accessToken);case 3:if(re(this.refreshToken,t,"user-token-expired"),!this.refreshToken){e.next=8;break}return e.next=7,this.refresh(t,this.refreshToken);case 7:return e.abrupt("return",this.accessToken);case 8:return e.abrupt("return",null);case 9:case"end":return e.stop()}}),e,this)}))),function(e){return n.apply(this,arguments)})},{key:"clearRefreshToken",value:function(){this.refreshToken=null}},{key:"refresh",value:(t=h(u().mark((function e(t,n){var r,i,a,s;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,tt(t,n);case 2:r=e.sent,i=r.accessToken,a=r.refreshToken,s=r.expiresIn,this.updateTokensAndExpiration(i,a,Number(s));case 7:case"end":return e.stop()}}),e,this)}))),function(e,n){return t.apply(this,arguments)})},{key:"updateTokensAndExpiration",value:function(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+1e3*n}},{key:"toJSON",value:function(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}},{key:"_assign",value:function(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}},{key:"_clone",value:function(){return Object.assign(new e,this.toJSON())}},{key:"_performRefresh",value:function(){return ie("not implemented")}}],[{key:"fromJSON",value:function(t,n){var r=n.refreshToken,i=n.accessToken,a=n.expirationTime,s=new e;return r&&(re("string"==typeof r,"internal-error",{appName:t}),s.refreshToken=r),i&&(re("string"==typeof i,"internal-error",{appName:t}),s.accessToken=i),a&&(re("number"==typeof a,"internal-error",{appName:t}),s.expirationTime=a),s}}]);var t,n}();
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function st(e,t){re("string"==typeof e||void 0===e,"internal-error",{appName:t})}var ot=function(){function e(t){f(this,e);var n=t.uid,r=t.auth,i=t.stsTokenManager,a=b(t,["uid","auth","stsTokenManager"]);this.providerId="firebase",this.proactiveRefresh=new Be(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=n,this.auth=r,this.stsTokenManager=i,this.accessToken=i.accessToken,this.displayName=a.displayName||null,this.email=a.email||null,this.emailVerified=a.emailVerified||!1,this.phoneNumber=a.phoneNumber||null,this.photoURL=a.photoURL||null,this.isAnonymous=a.isAnonymous||!1,this.tenantId=a.tenantId||null,this.providerData=a.providerData?m(a.providerData):[],this.metadata=new Je(a.createdAt||void 0,a.lastLoginAt||void 0)}return v(e,[{key:"getIdToken",value:(a=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Ke(this,this.stsTokenManager.getToken(this.auth,t));case 2:if(re(n=e.sent,this.auth,"internal-error"),this.accessToken===n){e.next=9;break}return this.accessToken=n,e.next=8,this.auth._persistUserIfCurrent(this);case 8:this.auth._notifyListenersIfCurrent(this);case 9:return e.abrupt("return",n);case 10:case"end":return e.stop()}}),e,this)}))),function(e){return a.apply(this,arguments)})},{key:"getIdTokenResult",value:function(e){return function(e){return We.apply(this,arguments)}(this,e)}},{key:"reload",value:function(){return Qe(this)}},{key:"_assign",value:function(e){this!==e&&(re(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map((function(e){return Object.assign({},e)})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager))}},{key:"_clone",value:function(t){var n=new e(Object.assign(Object.assign({},this),{auth:t,stsTokenManager:this.stsTokenManager._clone()}));return n.metadata._copy(this.metadata),n}},{key:"_onReload",value:function(e){re(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}},{key:"_notifyReloadListener",value:function(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}},{key:"_startProactiveRefresh",value:function(){this.proactiveRefresh._start()}},{key:"_stopProactiveRefresh",value:function(){this.proactiveRefresh._stop()}},{key:"_updateTokensIfNecessary",value:(i=h(u().mark((function e(t){var n,r,i=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=i.length>1&&void 0!==i[1]&&i[1],r=!1,t.idToken&&t.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(t),r=!0),!n){e.next=6;break}return e.next=6,Ye(this);case 6:return e.next=8,this.auth._persistUserIfCurrent(this);case 8:r&&this.auth._notifyListenersIfCurrent(this);case 9:case"end":return e.stop()}}),e,this)}))),function(e){return i.apply(this,arguments)})},{key:"delete",value:(r=h(u().mark((function e(){var t;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!y(this.auth.app)){e.next=2;break}return e.abrupt("return",Promise.reject(ee(this.auth)));case 2:return e.next=4,this.getIdToken();case 4:return t=e.sent,e.next=7,Ke(this,Le(this.auth,{idToken:t}));case 7:return this.stsTokenManager.clearRefreshToken(),e.abrupt("return",this.auth.signOut());case 9:case"end":return e.stop()}}),e,this)}))),function(){return r.apply(this,arguments)})},{key:"toJSON",value:function(){return Object.assign(Object.assign({uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map((function(e){return Object.assign({},e)})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId},this.metadata.toJSON()),{apiKey:this.auth.config.apiKey,appName:this.auth.name})}},{key:"refreshToken",get:function(){return this.stsTokenManager.refreshToken||""}}],[{key:"_fromJSON",value:function(t,n){var r,i,a,s,o,u,c,l,p=null!==(r=n.displayName)&&void 0!==r?r:void 0,h=null!==(i=n.email)&&void 0!==i?i:void 0,f=null!==(a=n.phoneNumber)&&void 0!==a?a:void 0,d=null!==(s=n.photoURL)&&void 0!==s?s:void 0,v=null!==(o=n.tenantId)&&void 0!==o?o:void 0,m=null!==(u=n._redirectEventId)&&void 0!==u?u:void 0,k=null!==(c=n.createdAt)&&void 0!==c?c:void 0,y=null!==(l=n.lastLoginAt)&&void 0!==l?l:void 0,g=n.uid,w=n.emailVerified,b=n.isAnonymous,I=n.providerData,x=n.stsTokenManager;re(g&&x,t,"internal-error");var _=at.fromJSON(this.name,x);re("string"==typeof g,t,"internal-error"),st(p,t.name),st(h,t.name),re("boolean"==typeof w,t,"internal-error"),re("boolean"==typeof b,t,"internal-error"),st(f,t.name),st(d,t.name),st(v,t.name),st(m,t.name),st(k,t.name),st(y,t.name);var E=new e({uid:g,auth:t,email:h,emailVerified:w,displayName:p,isAnonymous:b,photoURL:d,phoneNumber:f,tenantId:v,stsTokenManager:_,createdAt:k,lastLoginAt:y});return I&&Array.isArray(I)&&(E.providerData=I.map((function(e){return Object.assign({},e)}))),m&&(E._redirectEventId=m),E}},{key:"_fromIdTokenResponse",value:(n=h(u().mark((function t(n,r){var i,a,s,o=arguments;return u().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return i=o.length>2&&void 0!==o[2]&&o[2],(a=new at).updateFromServerResponse(r),s=new e({uid:r.localId,auth:n,stsTokenManager:a,isAnonymous:i}),t.next=6,Ye(s);case 6:return t.abrupt("return",s);case 7:case"end":return t.stop()}}),t)}))),function(e,t){return n.apply(this,arguments)})},{key:"_fromGetAccountInfoResponse",value:(t=h(u().mark((function t(n,r,i){var a,s,o,c,l,p;return u().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return re(void 0!==(a=r.users[0]).localId,"internal-error"),s=void 0!==a.providerUserInfo?et(a.providerUserInfo):[],o=!(a.email&&a.passwordHash||(null==s?void 0:s.length)),(c=new at).updateFromIdToken(i),l=new e({uid:a.localId,auth:n,stsTokenManager:c,isAnonymous:o}),p={uid:a.localId,displayName:a.displayName||null,photoURL:a.photoUrl||null,email:a.email||null,emailVerified:a.emailVerified||!1,phoneNumber:a.phoneNumber||null,tenantId:a.tenantId||null,providerData:s,metadata:new Je(a.createdAt,a.lastLoginAt),isAnonymous:!(a.email&&a.passwordHash||(null==s?void 0:s.length))},Object.assign(l,p),t.abrupt("return",l);case 10:case"end":return t.stop()}}),t)}))),function(e,n,r){return t.apply(this,arguments)})}]);var t,n,r,i,a}(),ut=new Map;
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function ct(e){ae(e instanceof Function,"Expected a class definition");var t=ut.get(e);return t?(ae(t instanceof e,"Instance stored in cache mismatched with class"),t):(t=new e,ut.set(e,t),t)}
/**
             * @license
             * Copyright 2019 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */var lt=function(){return v((function e(){f(this,e),this.type="NONE",this.storage={}}),[{key:"_isAvailable",value:(r=h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",!0);case 1:case"end":return e.stop()}}),e)}))),function(){return r.apply(this,arguments)})},{key:"_set",value:(n=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.storage[t]=n;case 1:case"end":return e.stop()}}),e,this)}))),function(e,t){return n.apply(this,arguments)})},{key:"_get",value:(t=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=this.storage[t],e.abrupt("return",void 0===n?null:n);case 2:case"end":return e.stop()}}),e,this)}))),function(e){return t.apply(this,arguments)})},{key:"_remove",value:(e=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:delete this.storage[t];case 1:case"end":return e.stop()}}),e,this)}))),function(t){return e.apply(this,arguments)})},{key:"_addListener",value:function(e,t){}},{key:"_removeListener",value:function(e,t){}}]);var e,t,n,r}();lt.type="NONE";var pt=lt;
/**
             * @license
             * Copyright 2019 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function ht(e,t,n){return"firebase".concat(":",e,":").concat(t,":").concat(n)}var ft=function(){function e(t,n,r){f(this,e),this.persistence=t,this.auth=n,this.userKey=r;var i=this.auth,a=i.config,s=i.name;this.fullUserKey=ht(this.userKey,a.apiKey,s),this.fullPersistenceKey=ht("persistence",a.apiKey,s),this.boundEventHandler=n._onStorageEvent.bind(n),this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}return v(e,[{key:"setCurrentUser",value:function(e){return this.persistence._set(this.fullUserKey,e.toJSON())}},{key:"getCurrentUser",value:(r=h(u().mark((function e(){var t,n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.persistence._get(this.fullUserKey);case 2:if(t=e.sent){e.next=5;break}return e.abrupt("return",null);case 5:if("string"!=typeof t){e.next=12;break}return e.next=8,Ve(this.auth,{idToken:t}).catch((function(){}));case 8:if(n=e.sent){e.next=11;break}return e.abrupt("return",null);case 11:return e.abrupt("return",ot._fromGetAccountInfoResponse(this.auth,n,t));case 12:return e.abrupt("return",ot._fromJSON(this.auth,t));case 13:case"end":return e.stop()}}),e,this)}))),function(){return r.apply(this,arguments)})},{key:"removeCurrentUser",value:function(){return this.persistence._remove(this.fullUserKey)}},{key:"savePersistenceForRedirect",value:function(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}},{key:"setPersistence",value:(n=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.persistence!==t){e.next=2;break}return e.abrupt("return");case 2:return e.next=4,this.getCurrentUser();case 4:return n=e.sent,e.next=7,this.removeCurrentUser();case 7:if(this.persistence=t,!n){e.next=10;break}return e.abrupt("return",this.setCurrentUser(n));case 10:case"end":return e.stop()}}),e,this)}))),function(e){return n.apply(this,arguments)})},{key:"delete",value:function(){this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}}],[{key:"create",value:(t=h(u().mark((function t(n,r){var i,a,s,o,c,p,f,d,v,m,k,y,g=arguments;return u().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(i=g.length>2&&void 0!==g[2]?g[2]:"authUser",r.length){t.next=3;break}return t.abrupt("return",new e(ct(pt),n,i));case 3:return t.next=5,Promise.all(r.map(function(){var e=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t._isAvailable();case 2:if(!e.sent){e.next=4;break}return e.abrupt("return",t);case 4:return e.abrupt("return",void 0);case 5:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}()));case 5:a=t.sent.filter((function(e){return e})),s=a[0]||ct(pt),o=ht(i,n.config.apiKey,n.name),c=null,p=l(r),t.prev=10,p.s();case 12:if((f=p.n()).done){t.next=41;break}return d=f.value,t.prev=14,t.next=17,d._get(o);case 17:if(!(v=t.sent)){t.next=35;break}if(m=void 0,"string"!=typeof v){t.next=31;break}return t.next=23,Ve(n,{idToken:v}).catch((function(){}));case 23:if(k=t.sent){t.next=26;break}return t.abrupt("break",41);case 26:return t.next=28,ot._fromGetAccountInfoResponse(n,k,v);case 28:m=t.sent,t.next=32;break;case 31:m=ot._fromJSON(n,v);case 32:return d!==s&&(c=m),s=d,t.abrupt("break",41);case 35:t.next=39;break;case 37:t.prev=37,t.t0=t.catch(14);case 39:t.next=12;break;case 41:t.next=46;break;case 43:t.prev=43,t.t1=t.catch(10),p.e(t.t1);case 46:return t.prev=46,p.f(),t.finish(46);case 49:if(y=a.filter((function(e){return e._shouldAllowMigration})),s._shouldAllowMigration&&y.length){t.next=52;break}return t.abrupt("return",new e(s,n,i));case 52:if(s=y[0],!c){t.next=56;break}return t.next=56,s._set(o,c.toJSON());case 56:return t.next=58,Promise.all(r.map(function(){var e=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t===s){e.next=8;break}return e.prev=1,e.next=4,t._remove(o);case 4:e.next=8;break;case 6:e.prev=6,e.t0=e.catch(1);case 8:case"end":return e.stop()}}),e,null,[[1,6]])})));return function(t){return e.apply(this,arguments)}}()));case 58:return t.abrupt("return",new e(s,n,i));case 59:case"end":return t.stop()}}),t,null,[[10,43,46,49],[14,37]])}))),function(e,n){return t.apply(this,arguments)})}]);var t,n,r}();
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function dt(e){var t=e.toLowerCase();if(t.includes("opera/")||t.includes("opr/")||t.includes("opios/"))return"Opera";if(yt(t))return"IEMobile";if(t.includes("msie")||t.includes("trident/"))return"IE";if(t.includes("edge/"))return"Edge";if(vt(t))return"Firefox";if(t.includes("silk/"))return"Silk";if(wt(t))return"Blackberry";if(bt(t))return"Webos";if(mt(t))return"Safari";if((t.includes("chrome/")||kt(t))&&!t.includes("edge/"))return"Chrome";if(gt(t))return"Android";var n=e.match(/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/);return 2===(null==n?void 0:n.length)?n[1]:"Other"}function vt(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:T();return/firefox\//i.test(e)}function mt(){var e=(arguments.length>0&&void 0!==arguments[0]?arguments[0]:T()).toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function kt(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:T();return/crios\//i.test(e)}function yt(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:T();return/iemobile/i.test(e)}function gt(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:T();return/android/i.test(e)}function wt(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:T();return/blackberry/i.test(e)}function bt(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:T();return/webos/i.test(e)}function It(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:T();return/iphone|ipad|ipod/i.test(e)||/macintosh/i.test(e)&&/mobile/i.test(e)}function xt(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:T();return It(e)||gt(e)||bt(e)||wt(e)||/windows phone/i.test(e)||yt(e)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function _t(e){var t,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[];switch(e){case"Browser":t=dt(T());break;case"Worker":t="".concat(dt(T()),"-").concat(e);break;default:t=e}var r=n.length?n.join(","):"FirebaseCore-web";return"".concat(t,"/","JsCore","/").concat(A,"/").concat(r)}
/**
             * @license
             * Copyright 2022 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */var Et=function(){return v((function e(t){f(this,e),this.auth=t,this.queue=[]}),[{key:"pushCallback",value:function(e,t){var n=this,r=function(t){return new Promise((function(n,r){try{n(e(t))}catch(i){r(i)}}))};r.onAbort=t,this.queue.push(r);var i=this.queue.length-1;return function(){n.queue[i]=function(){return Promise.resolve()}}}},{key:"runMiddleware",value:(e=h(u().mark((function e(t){var n,r,i,a,s,o,c;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.auth.currentUser!==t){e.next=2;break}return e.abrupt("return");case 2:n=[],e.prev=3,r=l(this.queue),e.prev=5,r.s();case 7:if((i=r.n()).done){e.next=14;break}return a=i.value,e.next=11,a(t);case 11:a.onAbort&&n.push(a.onAbort);case 12:e.next=7;break;case 14:e.next=19;break;case 16:e.prev=16,e.t0=e.catch(5),r.e(e.t0);case 19:return e.prev=19,r.f(),e.finish(19);case 22:e.next=30;break;case 24:e.prev=24,e.t1=e.catch(3),n.reverse(),s=l(n);try{for(s.s();!(o=s.n()).done;){c=o.value;try{c()}catch(u){}}}catch(p){s.e(p)}finally{s.f()}throw this.auth._errorFactory.create("login-blocked",{originalMessage:null===e.t1||void 0===e.t1?void 0:e.t1.message});case 30:case"end":return e.stop()}}),e,this,[[3,24],[5,16,19,22]])}))),function(t){return e.apply(this,arguments)})}]);var e}();
/**
             * @license
             * Copyright 2023 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Tt(e){return Rt.apply(this,arguments)}
/**
             * @license
             * Copyright 2023 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Rt(){return Rt=h(u().mark((function e(t){var n,r=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.length>1&&void 0!==r[1]?r[1]:{},e.abrupt("return",me(t,"GET","/v2/passwordPolicy",ve(t,n)));case 2:case"end":return e.stop()}}),e)}))),Rt.apply(this,arguments)}var St=function(){return v((function e(t){var n,r,i,a;f(this,e);var s=t.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=null!==(n=s.minPasswordLength)&&void 0!==n?n:6,s.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=s.maxPasswordLength),void 0!==s.containsLowercaseCharacter&&(this.customStrengthOptions.containsLowercaseLetter=s.containsLowercaseCharacter),void 0!==s.containsUppercaseCharacter&&(this.customStrengthOptions.containsUppercaseLetter=s.containsUppercaseCharacter),void 0!==s.containsNumericCharacter&&(this.customStrengthOptions.containsNumericCharacter=s.containsNumericCharacter),void 0!==s.containsNonAlphanumericCharacter&&(this.customStrengthOptions.containsNonAlphanumericCharacter=s.containsNonAlphanumericCharacter),this.enforcementState=t.enforcementState,"ENFORCEMENT_STATE_UNSPECIFIED"===this.enforcementState&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=null!==(i=null===(r=t.allowedNonAlphanumericCharacters)||void 0===r?void 0:r.join(""))&&void 0!==i?i:"",this.forceUpgradeOnSignin=null!==(a=t.forceUpgradeOnSignin)&&void 0!==a&&a,this.schemaVersion=t.schemaVersion}),[{key:"validatePassword",value:function(e){var t,n,r,i,a,s,o={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,o),this.validatePasswordCharacterOptions(e,o),o.isValid&&(o.isValid=null===(t=o.meetsMinPasswordLength)||void 0===t||t),o.isValid&&(o.isValid=null===(n=o.meetsMaxPasswordLength)||void 0===n||n),o.isValid&&(o.isValid=null===(r=o.containsLowercaseLetter)||void 0===r||r),o.isValid&&(o.isValid=null===(i=o.containsUppercaseLetter)||void 0===i||i),o.isValid&&(o.isValid=null===(a=o.containsNumericCharacter)||void 0===a||a),o.isValid&&(o.isValid=null===(s=o.containsNonAlphanumericCharacter)||void 0===s||s),o}},{key:"validatePasswordLengthOptions",value:function(e,t){var n=this.customStrengthOptions.minPasswordLength,r=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),r&&(t.meetsMaxPasswordLength=e.length<=r)}},{key:"validatePasswordCharacterOptions",value:function(e,t){var n;this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);for(var r=0;r<e.length;r++)n=e.charAt(r),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}},{key:"updatePasswordCharacterOptionsStatuses",value:function(e,t,n,r,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=r)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}])}(),Pt=function(){return v((function e(t,n,r,i){var a=this;f(this,e),this.app=t,this.heartbeatServiceProvider=n,this.appCheckServiceProvider=r,this.config=i,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new Nt(this),this.idTokenSubscription=new Nt(this),this.beforeStateQueue=new Et(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=B,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=t.name,this.clientVersion=i.sdkClientVersion,this._persistenceManagerAvailable=new Promise((function(e){return a._resolvePersistenceManagerAvailable=e}))}),[{key:"_initializeWithPersistence",value:function(e,t){var n=this;return t&&(this._popupRedirectResolver=ct(t)),this._initializationPromise=this.queue(h(u().mark((function r(){var i,a,s;return u().wrap((function(r){for(;;)switch(r.prev=r.next){case 0:if(!n._deleted){r.next=2;break}return r.abrupt("return");case 2:return r.next=4,ft.create(n,e);case 4:if(n.persistenceManager=r.sent,null===(i=n._resolvePersistenceManagerAvailable)||void 0===i||i.call(n),!n._deleted){r.next=8;break}return r.abrupt("return");case 8:if(!(null===(a=n._popupRedirectResolver)||void 0===a?void 0:a._shouldInitProactively)){r.next=16;break}return r.prev=9,r.next=12,n._popupRedirectResolver._initialize(n);case 12:r.next=16;break;case 14:r.prev=14,r.t0=r.catch(9);case 16:return r.next=18,n.initializeCurrentUser(t);case 18:if(n.lastNotifiedUid=(null===(s=n.currentUser)||void 0===s?void 0:s.uid)||null,!n._deleted){r.next=21;break}return r.abrupt("return");case 21:n._isInitialized=!0;case 22:case"end":return r.stop()}}),r,null,[[9,14]])})))),this._initializationPromise}},{key:"_onStorageEvent",value:(E=h(u().mark((function e(){var t;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!this._deleted){e.next=2;break}return e.abrupt("return");case 2:return e.next=4,this.assertedPersistence.getCurrentUser();case 4:if(t=e.sent,this.currentUser||t){e.next=7;break}return e.abrupt("return");case 7:if(!this.currentUser||!t||this.currentUser.uid!==t.uid){e.next=12;break}return this._currentUser._assign(t),e.next=11,this.currentUser.getIdToken();case 11:return e.abrupt("return");case 12:return e.next=14,this._updateCurrentUser(t,!0);case 14:case"end":return e.stop()}}),e,this)}))),function(){return E.apply(this,arguments)})},{key:"initializeCurrentUserFromIdToken",value:(_=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Ve(this,{idToken:t});case 3:return n=e.sent,e.next=6,ot._fromGetAccountInfoResponse(this,n,t);case 6:return r=e.sent,e.next=9,this.directlySetCurrentUser(r);case 9:e.next=16;break;case 11:return e.prev=11,e.t0=e.catch(0),console.warn("FirebaseServerApp could not login user with provided authIdToken: ",e.t0),e.next=16,this.directlySetCurrentUser(null);case 16:case"end":return e.stop()}}),e,this,[[0,11]])}))),function(e){return _.apply(this,arguments)})},{key:"initializeCurrentUser",value:(x=h(u().mark((function e(t){var n,r,i,a,s,o,c,l,p=this;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!y(this.app)){e.next=7;break}if(!(r=this.app.settings.authIdToken)){e.next=6;break}return e.abrupt("return",new Promise((function(e){setTimeout((function(){return p.initializeCurrentUserFromIdToken(r).then(e,e)}))})));case 6:return e.abrupt("return",this.directlySetCurrentUser(null));case 7:return e.next=9,this.assertedPersistence.getCurrentUser();case 9:if(i=e.sent,a=i,s=!1,!t||!this.config.authDomain){e.next=21;break}return e.next=15,this.getOrInitRedirectPersistenceManager();case 15:return o=null===(n=this.redirectUser)||void 0===n?void 0:n._redirectEventId,c=null==a?void 0:a._redirectEventId,e.next=19,this.tryRedirectSignIn(t);case 19:l=e.sent,o&&o!==c||!(null==l?void 0:l.user)||(a=l.user,s=!0);case 21:if(a){e.next=23;break}return e.abrupt("return",this.directlySetCurrentUser(null));case 23:if(a._redirectEventId){e.next=39;break}if(!s){e.next=34;break}return e.prev=25,e.next=28,this.beforeStateQueue.runMiddleware(a);case 28:e.next=34;break;case 30:e.prev=30,e.t0=e.catch(25),a=i,this._popupRedirectResolver._overrideRedirectResult(this,(function(){return Promise.reject(e.t0)}));case 34:if(!a){e.next=38;break}return e.abrupt("return",this.reloadAndSetCurrentUserOrClear(a));case 38:return e.abrupt("return",this.directlySetCurrentUser(null));case 39:return re(this._popupRedirectResolver,this,"argument-error"),e.next=42,this.getOrInitRedirectPersistenceManager();case 42:if(!this.redirectUser||this.redirectUser._redirectEventId!==a._redirectEventId){e.next=44;break}return e.abrupt("return",this.directlySetCurrentUser(a));case 44:return e.abrupt("return",this.reloadAndSetCurrentUserOrClear(a));case 45:case"end":return e.stop()}}),e,this,[[25,30]])}))),function(e){return x.apply(this,arguments)})},{key:"tryRedirectSignIn",value:(I=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=null,e.prev=1,e.next=4,this._popupRedirectResolver._completeRedirectFn(this,t,!0);case 4:n=e.sent,e.next=11;break;case 7:return e.prev=7,e.t0=e.catch(1),e.next=11,this._setRedirectUser(null);case 11:return e.abrupt("return",n);case 12:case"end":return e.stop()}}),e,this,[[1,7]])}))),function(e){return I.apply(this,arguments)})},{key:"reloadAndSetCurrentUserOrClear",value:(b=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,Ye(t);case 3:e.next=9;break;case 5:if(e.prev=5,e.t0=e.catch(0),(null===e.t0||void 0===e.t0?void 0:e.t0.code)==="auth/".concat("network-request-failed")){e.next=9;break}return e.abrupt("return",this.directlySetCurrentUser(null));case 9:return e.abrupt("return",this.directlySetCurrentUser(t));case 10:case"end":return e.stop()}}),e,this,[[0,5]])}))),function(e){return b.apply(this,arguments)})},{key:"useDeviceLanguage",value:function(){this.languageCode=function(){if("undefined"==typeof navigator)return null;var e=navigator;return e.languages&&e.languages[0]||e.language||null}()}},{key:"_delete",value:(w=h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this._deleted=!0;case 1:case"end":return e.stop()}}),e,this)}))),function(){return w.apply(this,arguments)})},{key:"updateCurrentUser",value:(m=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!y(this.app)){e.next=2;break}return e.abrupt("return",Promise.reject(ee(this)));case 2:return(n=t?k(t):null)&&re(n.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),e.abrupt("return",this._updateCurrentUser(n&&n._clone(this)));case 5:case"end":return e.stop()}}),e,this)}))),function(e){return m.apply(this,arguments)})},{key:"_updateCurrentUser",value:(d=h(u().mark((function e(t){var n,r=this,i=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=i.length>1&&void 0!==i[1]&&i[1],!this._deleted){e.next=3;break}return e.abrupt("return");case 3:if(t&&re(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),n){e.next=7;break}return e.next=7,this.beforeStateQueue.runMiddleware(t);case 7:return e.abrupt("return",this.queue(h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.directlySetCurrentUser(t);case 2:r.notifyAuthListeners();case 3:case"end":return e.stop()}}),e)})))));case 8:case"end":return e.stop()}}),e,this)}))),function(e){return d.apply(this,arguments)})},{key:"signOut",value:(p=h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!y(this.app)){e.next=2;break}return e.abrupt("return",Promise.reject(ee(this)));case 2:return e.next=4,this.beforeStateQueue.runMiddleware(null);case 4:if(!this.redirectPersistenceManager&&!this._popupRedirectResolver){e.next=7;break}return e.next=7,this._setRedirectUser(null);case 7:return e.abrupt("return",this._updateCurrentUser(null,!0));case 8:case"end":return e.stop()}}),e,this)}))),function(){return p.apply(this,arguments)})},{key:"setPersistence",value:function(e){var t=this;return y(this.app)?Promise.reject(ee(this)):this.queue(h(u().mark((function n(){return u().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return n.next=2,t.assertedPersistence.setPersistence(ct(e));case 2:case"end":return n.stop()}}),n)}))))}},{key:"_getRecaptchaConfig",value:function(){return null==this.tenantId?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}},{key:"validatePassword",value:(l=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this._getPasswordPolicyInternal()){e.next=3;break}return e.next=3,this._updatePasswordPolicy();case 3:if((n=this._getPasswordPolicyInternal()).schemaVersion===this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION){e.next=6;break}return e.abrupt("return",Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})));case 6:return e.abrupt("return",n.validatePassword(t));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return l.apply(this,arguments)})},{key:"_getPasswordPolicyInternal",value:function(){return null===this.tenantId?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}},{key:"_updatePasswordPolicy",value:(c=h(u().mark((function e(){var t,n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Tt(this);case 2:t=e.sent,n=new St(t),null===this.tenantId?this._projectPasswordPolicy=n:this._tenantPasswordPolicies[this.tenantId]=n;case 5:case"end":return e.stop()}}),e,this)}))),function(){return c.apply(this,arguments)})},{key:"_getPersistenceType",value:function(){return this.assertedPersistence.persistence.type}},{key:"_getPersistence",value:function(){return this.assertedPersistence.persistence}},{key:"_updateErrorMap",value:function(e){this._errorFactory=new R("auth","Firebase",e())}},{key:"onAuthStateChanged",value:function(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}},{key:"beforeAuthStateChanged",value:function(e,t){return this.beforeStateQueue.pushCallback(e,t)}},{key:"onIdTokenChanged",value:function(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}},{key:"authStateReady",value:function(){var e=this;return new Promise((function(t,n){if(e.currentUser)t();else var r=e.onAuthStateChanged((function(){r(),t()}),n)}))}},{key:"revokeAccessToken",value:(o=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!this.currentUser){e.next=8;break}return e.next=3,this.currentUser.getIdToken();case 3:return n=e.sent,r={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:t,idToken:n},null!=this.tenantId&&(r.tenantId=this.tenantId),e.next=8,rt(this,r);case 8:case"end":return e.stop()}}),e,this)}))),function(e){return o.apply(this,arguments)})},{key:"toJSON",value:function(){var e;return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:null===(e=this._currentUser)||void 0===e?void 0:e.toJSON()}}},{key:"_setRedirectUser",value:(s=h(u().mark((function e(t,n){var r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.getOrInitRedirectPersistenceManager(n);case 2:return r=e.sent,e.abrupt("return",null===t?r.removeCurrentUser():r.setCurrentUser(t));case 4:case"end":return e.stop()}}),e,this)}))),function(e,t){return s.apply(this,arguments)})},{key:"getOrInitRedirectPersistenceManager",value:(a=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.redirectPersistenceManager){e.next=9;break}return re(n=t&&ct(t)||this._popupRedirectResolver,this,"argument-error"),e.next=5,ft.create(this,[ct(n._redirectPersistence)],"redirectUser");case 5:return this.redirectPersistenceManager=e.sent,e.next=8,this.redirectPersistenceManager.getCurrentUser();case 8:this.redirectUser=e.sent;case 9:return e.abrupt("return",this.redirectPersistenceManager);case 10:case"end":return e.stop()}}),e,this)}))),function(e){return a.apply(this,arguments)})},{key:"_redirectUserForId",value:(i=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!this._isInitialized){e.next=3;break}return e.next=3,this.queue(h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),e)}))));case 3:if((null===(n=this._currentUser)||void 0===n?void 0:n._redirectEventId)!==t){e.next=5;break}return e.abrupt("return",this._currentUser);case 5:if((null===(r=this.redirectUser)||void 0===r?void 0:r._redirectEventId)!==t){e.next=7;break}return e.abrupt("return",this.redirectUser);case 7:return e.abrupt("return",null);case 8:case"end":return e.stop()}}),e,this)}))),function(e){return i.apply(this,arguments)})},{key:"_persistUserIfCurrent",value:(r=h(u().mark((function e(t){var n=this;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t!==this.currentUser){e.next=2;break}return e.abrupt("return",this.queue(h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",n.directlySetCurrentUser(t));case 1:case"end":return e.stop()}}),e)})))));case 2:case"end":return e.stop()}}),e,this)}))),function(e){return r.apply(this,arguments)})},{key:"_notifyListenersIfCurrent",value:function(e){e===this.currentUser&&this.notifyAuthListeners()}},{key:"_key",value:function(){return"".concat(this.config.authDomain,":").concat(this.config.apiKey,":").concat(this.name)}},{key:"_startProactiveRefresh",value:function(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}},{key:"_stopProactiveRefresh",value:function(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}},{key:"_currentUser",get:function(){return this.currentUser}},{key:"notifyAuthListeners",value:function(){var e,t;if(this._isInitialized){this.idTokenSubscription.next(this.currentUser);var n=null!==(t=null===(e=this.currentUser)||void 0===e?void 0:e.uid)&&void 0!==t?t:null;this.lastNotifiedUid!==n&&(this.lastNotifiedUid=n,this.authStateSubscription.next(this.currentUser))}}},{key:"registerStateListener",value:function(e,t,n,r){var i=this;if(this._deleted)return function(){};var a="function"==typeof t?t:t.next.bind(t),s=!1,o=this._isInitialized?Promise.resolve():this._initializationPromise;if(re(o,this,"internal-error"),o.then((function(){s||a(i.currentUser)})),"function"==typeof t){var u=e.addObserver(t,n,r);return function(){s=!0,u()}}var c=e.addObserver(t);return function(){s=!0,c()}}},{key:"directlySetCurrentUser",value:(n=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.currentUser&&this.currentUser!==t&&this._currentUser._stopProactiveRefresh(),t&&this.isProactiveRefreshEnabled&&t._startProactiveRefresh(),this.currentUser=t,!t){e.next=8;break}return e.next=6,this.assertedPersistence.setCurrentUser(t);case 6:e.next=10;break;case 8:return e.next=10,this.assertedPersistence.removeCurrentUser();case 10:case"end":return e.stop()}}),e,this)}))),function(e){return n.apply(this,arguments)})},{key:"queue",value:function(e){return this.operations=this.operations.then(e,e),this.operations}},{key:"assertedPersistence",get:function(){return re(this.persistenceManager,this,"internal-error"),this.persistenceManager}},{key:"_logFramework",value:function(e){e&&!this.frameworks.includes(e)&&(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=_t(this.config.clientPlatform,this._getFrameworks()))}},{key:"_getFrameworks",value:function(){return this.frameworks}},{key:"_getAdditionalHeaders",value:(t=h(u().mark((function e(){var t,n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=g({},"X-Client-Version",this.clientVersion),this.app.options.appId&&(n["X-Firebase-gmpid"]=this.app.options.appId),e.next=4,null===(t=this.heartbeatServiceProvider.getImmediate({optional:!0}))||void 0===t?void 0:t.getHeartbeatsHeader();case 4:return(r=e.sent)&&(n["X-Firebase-Client"]=r),e.next=8,this._getAppCheckToken();case 8:return(i=e.sent)&&(n["X-Firebase-AppCheck"]=i),e.abrupt("return",n);case 11:case"end":return e.stop()}}),e,this)}))),function(){return t.apply(this,arguments)})},{key:"_getAppCheckToken",value:(e=h(u().mark((function e(){var t,n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!y(this.app)||!this.app.settings.appCheckToken){e.next=2;break}return e.abrupt("return",this.app.settings.appCheckToken);case 2:return e.next=4,null===(t=this.appCheckServiceProvider.getImmediate({optional:!0}))||void 0===t?void 0:t.getToken();case 4:return(null==(n=e.sent)?void 0:n.error)&&Y("Error while retrieving App Check token: ".concat(n.error)),e.abrupt("return",null==n?void 0:n.token);case 7:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)})}]);var e,t,n,r,i,a,s,o,c,l,p,d,m,w,b,I,x,_,E}();function Ot(e){return k(e)}var Nt=function(){return v((function e(t){var n=this;f(this,e),this.auth=t,this.observer=null,this.addObserver=W((function(e){return n.observer=e}))}),[{key:"next",get:function(){return re(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}])}(),Ct={loadJS:function(){return h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:throw new Error("Unable to load external scripts");case 1:case"end":return e.stop()}}),e)})))()},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function At(e){return Ct.loadJS(e)}function Lt(e){return"__".concat(e).concat(Math.floor(1e6*Math.random()))}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */var Ut=1e12,Dt=function(){return v((function e(t){f(this,e),this.auth=t,this.counter=Ut,this._widgets=new Map}),[{key:"render",value:function(e,t){var n=this.counter;return this._widgets.set(n,new jt(e,this.auth.name,t||{})),this.counter++,n}},{key:"reset",value:function(e){var t,n=e||Ut;null===(t=this._widgets.get(n))||void 0===t||t.delete(),this._widgets.delete(n)}},{key:"getResponse",value:function(e){var t,n=e||Ut;return(null===(t=this._widgets.get(n))||void 0===t?void 0:t.getResponse())||""}},{key:"execute",value:(e=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t||Ut,null===(n=this._widgets.get(r))||void 0===n||n.execute(),e.abrupt("return","");case 3:case"end":return e.stop()}}),e,this)}))),function(t){return e.apply(this,arguments)})}]);var e}(),Mt=function(){return v((function e(){f(this,e),this.enterprise=new Vt}),[{key:"ready",value:function(e){e()}},{key:"execute",value:function(e,t){return Promise.resolve("token")}},{key:"render",value:function(e,t){return""}}])}(),Vt=function(){return v((function e(){f(this,e)}),[{key:"ready",value:function(e){e()}},{key:"execute",value:function(e,t){return Promise.resolve("token")}},{key:"render",value:function(e,t){return""}}])}(),jt=function(){return v((function e(t,n,r){var i=this;f(this,e),this.params=r,this.timerId=null,this.deleted=!1,this.responseToken=null,this.clickHandler=function(){i.execute()};var a="string"==typeof t?document.getElementById(t):t;re(a,"argument-error",{appName:n}),this.container=a,this.isVisible="invisible"!==this.params.size,this.isVisible?this.execute():this.container.addEventListener("click",this.clickHandler)}),[{key:"getResponse",value:function(){return this.checkIfDeleted(),this.responseToken}},{key:"delete",value:function(){this.checkIfDeleted(),this.deleted=!0,this.timerId&&(clearTimeout(this.timerId),this.timerId=null),this.container.removeEventListener("click",this.clickHandler)}},{key:"execute",value:function(){var e=this;this.checkIfDeleted(),this.timerId||(this.timerId=window.setTimeout((function(){e.responseToken=function(e){for(var t=[],n="1234567890abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ",r=0;r<e;r++)t.push(n.charAt(Math.floor(Math.random()*n.length)));return t.join("")}(50);var t=e.params,n=t.callback,r=t["expired-callback"];if(n)try{n(e.responseToken)}catch(i){}e.timerId=window.setTimeout((function(){if(e.timerId=null,e.responseToken=null,r)try{r()}catch(i){}e.isVisible&&e.execute()}),6e4)}),500))}},{key:"checkIfDeleted",value:function(){if(this.deleted)throw new Error("reCAPTCHA mock was already deleted!")}}])}();var Ft="NO_RECAPTCHA",Wt=function(){return v((function e(t){f(this,e),this.type="recaptcha-enterprise",this.auth=Ot(t)}),[{key:"verify",value:(e=h(u().mark((function e(){var t,n,r,i,a,s,o=this,c=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a=function(e,n,r){var i=window.grecaptcha;Se(i)?i.enterprise.ready((function(){i.enterprise.execute(e,{action:t}).then((function(e){n(e)})).catch((function(){n(Ft)}))})):r(Error("No reCAPTCHA enterprise script loaded."))},i=function(){return i=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n){e.next=5;break}if(null!=t.tenantId||null==t._agentRecaptchaConfig){e.next=3;break}return e.abrupt("return",t._agentRecaptchaConfig.siteKey);case 3:if(null==t.tenantId||void 0===t._tenantRecaptchaConfigs[t.tenantId]){e.next=5;break}return e.abrupt("return",t._tenantRecaptchaConfigs[t.tenantId].siteKey);case 5:return e.abrupt("return",new Promise(function(){var e=h(u().mark((function e(n,r){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:Ce(t,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"}).then((function(e){if(void 0!==e.recaptchaKey){var i=new Pe(e);return null==t.tenantId?t._agentRecaptchaConfig=i:t._tenantRecaptchaConfigs[t.tenantId]=i,n(i.siteKey)}r(new Error("recaptcha Enterprise site key undefined"))})).catch((function(e){r(e)}));case 1:case"end":return e.stop()}}),e)})));return function(t,n){return e.apply(this,arguments)}}()));case 6:case"end":return e.stop()}}),e)}))),i.apply(this,arguments)},r=function(e){return i.apply(this,arguments)},t=c.length>0&&void 0!==c[0]?c[0]:"verify",n=c.length>1&&void 0!==c[1]&&c[1],!this.auth.settings.appVerificationDisabledForTesting){e.next=8;break}return s=new Mt,e.abrupt("return",s.execute("siteKey",{action:"verify"}));case 8:return e.abrupt("return",new Promise((function(e,t){r(o.auth).then((function(r){if(!n&&Se(window.grecaptcha))a(r,e,t);else{if("undefined"==typeof window)return void t(new Error("RecaptchaVerifier is only supported in browser"));var i=Ct.recaptchaEnterpriseScript;0!==i.length&&(i+=r),At(i).then((function(){a(r,e,t)})).catch((function(e){t(e)}))}})).catch((function(e){t(e)}))})));case 9:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)})}]);var e}();function Ht(e,t,n){return Gt.apply(this,arguments)}function Gt(){return Gt=h(u().mark((function e(t,n,r){var i,a,s,o,c,l,p,h,f=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(i=f.length>3&&void 0!==f[3]&&f[3],a=f.length>4&&void 0!==f[4]&&f[4],s=new Wt(t),!a){e.next=7;break}o=Ft,e.next=18;break;case 7:return e.prev=7,e.next=10,s.verify(r);case 10:o=e.sent,e.next=18;break;case 13:return e.prev=13,e.t0=e.catch(7),e.next=17,s.verify(r,!0);case 17:o=e.sent;case 18:if(c=Object.assign({},n),"mfaSmsEnrollment"!==r&&"mfaSmsSignIn"!==r){e.next=22;break}return"phoneEnrollmentInfo"in c?(l=c.phoneEnrollmentInfo.phoneNumber,p=c.phoneEnrollmentInfo.recaptchaToken,Object.assign(c,{phoneEnrollmentInfo:{phoneNumber:l,recaptchaToken:p,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})):"phoneSignInInfo"in c&&(h=c.phoneSignInInfo.recaptchaToken,Object.assign(c,{phoneSignInInfo:{recaptchaToken:h,captchaResponse:o,clientType:"CLIENT_TYPE_WEB",recaptchaVersion:"RECAPTCHA_ENTERPRISE"}})),e.abrupt("return",c);case 22:return i?Object.assign(c,{captchaResp:o}):Object.assign(c,{captchaResponse:o}),Object.assign(c,{clientType:"CLIENT_TYPE_WEB"}),Object.assign(c,{recaptchaVersion:"RECAPTCHA_ENTERPRISE"}),e.abrupt("return",c);case 26:case"end":return e.stop()}}),e,null,[[7,13]])}))),Gt.apply(this,arguments)}function zt(e,t,n,r,i){return Kt.apply(this,arguments)}function Kt(){return Kt=h(u().mark((function e(t,n,r,i,a){var s,o,c,l,p;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if("EMAIL_PASSWORD_PROVIDER"!==a){e.next=11;break}if(!(null===(s=t._getRecaptchaConfig())||void 0===s?void 0:s.isProviderEnabled("EMAIL_PASSWORD_PROVIDER"))){e.next=8;break}return e.next=4,Ht(t,n,r,"getOobCode"===r);case 4:return c=e.sent,e.abrupt("return",i(t,c));case 8:return e.abrupt("return",i(t,n).catch(function(){var e=h(u().mark((function e(a){var s;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a.code!=="auth/".concat("missing-recaptcha-token")){e.next=8;break}return console.log("".concat(r," is protected by reCAPTCHA Enterprise for this project. Automatically triggering the reCAPTCHA flow and restarting the flow.")),e.next=4,Ht(t,n,r,"getOobCode"===r);case 4:return s=e.sent,e.abrupt("return",i(t,s));case 8:return e.abrupt("return",Promise.reject(a));case 9:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}()));case 9:case 23:e.next=26;break;case 11:if("PHONE_PROVIDER"!==a){e.next=25;break}if(!(null===(o=t._getRecaptchaConfig())||void 0===o?void 0:o.isProviderEnabled("PHONE_PROVIDER"))){e.next=19;break}return e.next=15,Ht(t,n,r);case 15:return l=e.sent,e.abrupt("return",i(t,l).catch(function(){var e=h(u().mark((function e(a){var s,o;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if("AUDIT"!==(null===(s=t._getRecaptchaConfig())||void 0===s?void 0:s.getProviderEnforcementState("PHONE_PROVIDER"))){e.next=7;break}if(a.code!=="auth/".concat("missing-recaptcha-token")&&a.code!=="auth/".concat("invalid-app-credential")){e.next=7;break}return console.log("Failed to verify with reCAPTCHA Enterprise. Automatically triggering the reCAPTCHA v2 flow to complete the ".concat(r," flow.")),e.next=5,Ht(t,n,r,!1,!0);case 5:return o=e.sent,e.abrupt("return",i(t,o));case 7:return e.abrupt("return",Promise.reject(a));case 8:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}()));case 19:return e.next=21,Ht(t,n,r,!1,!0);case 21:return p=e.sent,e.abrupt("return",i(t,p));case 25:return e.abrupt("return",Promise.reject(a+" provider is not supported."));case 26:case"end":return e.stop()}}),e)}))),Kt.apply(this,arguments)}function qt(e){return Bt.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Bt(){return(Bt=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=Ot(t),e.next=3,Ce(n,{clientType:"CLIENT_TYPE_WEB",version:"RECAPTCHA_ENTERPRISE"});case 3:r=e.sent,i=new Pe(r),null==n.tenantId?n._agentRecaptchaConfig=i:n._tenantRecaptchaConfigs[n.tenantId]=i,i.isAnyProviderEnabled()&&new Wt(n).verify();case 7:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Jt(e,t,n){var r=Ot(e);re(/^https?:\/\//.test(t),r,"invalid-emulator-scheme");var i=Yt(t),a=function(e){var t=Yt(e),n=/(\/\/)?([^?#/]+)/.exec(e.substr(t.length));if(!n)return{host:"",port:null};var r=n[2].split("@").pop()||"",i=/^(\[[^\]]+\])(:|$)/.exec(r);if(i){var a=i[1];return{host:a,port:Xt(r.substr(a.length+1))}}var s=c(r.split(":"),2);return{host:s[0],port:Xt(s[1])}}(t),s=a.host,o=a.port,u=null===o?"":":".concat(o),l={url:"".concat(i,"//").concat(s).concat(u,"/")},p=Object.freeze({host:s,port:o,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:!1})});if(!r._canInitEmulator)return re(r.config.emulator&&r.emulatorConfig,r,"emulator-config-failed"),void re(w(l,r.config.emulator)&&w(p,r.emulatorConfig),r,"emulator-config-failed");r.config.emulator=l,r.emulatorConfig=p,r.settings.appVerificationDisabledForTesting=!0,function(){function e(){var e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}"undefined"!=typeof console&&"function"==typeof console.info&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials.");"undefined"!=typeof window&&"undefined"!=typeof document&&("loading"===document.readyState?window.addEventListener("DOMContentLoaded",e):e())}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */()}function Yt(e){var t=e.indexOf(":");return t<0?"":e.substr(0,t+1)}function Xt(e){if(!e)return null;var t=Number(e);return isNaN(t)?null:t}var Qt=function(){return v((function e(t,n){f(this,e),this.providerId=t,this.signInMethod=n}),[{key:"toJSON",value:function(){return ie("not implemented")}},{key:"_getIdTokenResponse",value:function(e){return ie("not implemented")}},{key:"_linkToIdToken",value:function(e,t){return ie("not implemented")}},{key:"_getReauthenticationResolver",value:function(e){return ie("not implemented")}}])}();
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Zt(e,t){return $t.apply(this,arguments)}function $t(){return($t=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",me(t,"POST","/v1/accounts:resetPassword",ve(t,n)));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function en(e,t){return tn.apply(this,arguments)}function tn(){return(tn=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",me(t,"POST","/v1/accounts:update",n));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function nn(e,t){return rn.apply(this,arguments)}function rn(){return(rn=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",me(t,"POST","/v1/accounts:signUp",n));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function an(e,t){return sn.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function sn(){return(sn=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",me(t,"POST","/v1/accounts:update",ve(t,n)));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function on(e,t){return un.apply(this,arguments)}function un(){return(un=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",we(t,"POST","/v1/accounts:signInWithPassword",ve(t,n)));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function cn(e,t){return ln.apply(this,arguments)}function ln(){return(ln=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",me(t,"POST","/v1/accounts:sendOobCode",ve(t,n)));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function pn(e,t){return hn.apply(this,arguments)}function hn(){return(hn=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",cn(t,n));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function fn(e,t){return dn.apply(this,arguments)}function dn(){return(dn=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",cn(t,n));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function vn(e,t){return mn.apply(this,arguments)}function mn(){return(mn=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",cn(t,n));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function kn(e,t){return yn.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function yn(){return(yn=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",cn(t,n));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function gn(e,t){return wn.apply(this,arguments)}function wn(){return(wn=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",we(t,"POST","/v1/accounts:signInWithEmailLink",ve(t,n)));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function bn(e,t){return In.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function In(){return(In=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",we(t,"POST","/v1/accounts:signInWithEmailLink",ve(t,n)));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var xn=function(e){function t(e,n,i){var a,s=arguments.length>3&&void 0!==arguments[3]?arguments[3]:null;return f(this,t),(a=r(this,t,["password",i]))._email=e,a._password=n,a._tenantId=s,a}return s(t,e),v(t,[{key:"toJSON",value:function(){return{email:this._email,password:this._password,signInMethod:this.signInMethod,tenantId:this._tenantId}}},{key:"_getIdTokenResponse",value:(i=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:e.t0=this.signInMethod,e.next="password"===e.t0?3:"emailLink"===e.t0?5:6;break;case 3:return n={returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"},e.abrupt("return",zt(t,n,"signInWithPassword",on,"EMAIL_PASSWORD_PROVIDER"));case 5:return e.abrupt("return",gn(t,{email:this._email,oobCode:this._password}));case 6:Q(t,"internal-error");case 7:case"end":return e.stop()}}),e,this)}))),function(e){return i.apply(this,arguments)})},{key:"_linkToIdToken",value:(n=h(u().mark((function e(t,n){var r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:e.t0=this.signInMethod,e.next="password"===e.t0?3:"emailLink"===e.t0?5:6;break;case 3:return r={idToken:n,returnSecureToken:!0,email:this._email,password:this._password,clientType:"CLIENT_TYPE_WEB"},e.abrupt("return",zt(t,r,"signUpPassword",nn,"EMAIL_PASSWORD_PROVIDER"));case 5:return e.abrupt("return",bn(t,{idToken:n,email:this._email,oobCode:this._password}));case 6:Q(t,"internal-error");case 7:case"end":return e.stop()}}),e,this)}))),function(e,t){return n.apply(this,arguments)})},{key:"_getReauthenticationResolver",value:function(e){return this._getIdTokenResponse(e)}}],[{key:"_fromEmailAndPassword",value:function(e,n){return new t(e,n,"password")}},{key:"_fromEmailAndCode",value:function(e,n){return new t(e,n,"emailLink",arguments.length>2&&void 0!==arguments[2]?arguments[2]:null)}},{key:"fromJSON",value:function(e){var t="string"==typeof e?JSON.parse(e):e;if((null==t?void 0:t.email)&&(null==t?void 0:t.password)){if("password"===t.signInMethod)return this._fromEmailAndPassword(t.email,t.password);if("emailLink"===t.signInMethod)return this._fromEmailAndCode(t.email,t.password,t.tenantId)}return null}}]);var n,i}(Qt);
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function _n(e,t){return En.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function En(){return(En=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",we(t,"POST","/v1/accounts:signInWithIdp",ve(t,n)));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var Tn=function(e){function t(){var e;return f(this,t),(e=r(this,t,arguments)).pendingToken=null,e}return s(t,e),v(t,[{key:"toJSON",value:function(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}},{key:"_getIdTokenResponse",value:function(e){return _n(e,this.buildRequest())}},{key:"_linkToIdToken",value:function(e,t){var n=this.buildRequest();return n.idToken=t,_n(e,n)}},{key:"_getReauthenticationResolver",value:function(e){var t=this.buildRequest();return t.autoCreate=!1,_n(e,t)}},{key:"buildRequest",value:function(){var e={requestUri:"http://localhost",returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{var t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=I(t)}return e}}],[{key:"_fromParams",value:function(e){var n=new t(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(n.idToken=e.idToken),e.accessToken&&(n.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(n.nonce=e.nonce),e.pendingToken&&(n.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(n.accessToken=e.oauthToken,n.secret=e.oauthTokenSecret):Q("argument-error"),n}},{key:"fromJSON",value:function(e){var n="string"==typeof e?JSON.parse(e):e,r=n.providerId,i=n.signInMethod,a=b(n,["providerId","signInMethod"]);if(!r||!i)return null;var s=new t(r,i);return s.idToken=a.idToken||void 0,s.accessToken=a.accessToken||void 0,s.secret=a.secret,s.nonce=a.nonce,s.pendingToken=a.pendingToken||null,s}}])}(Qt);
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
function Rn(e,t){return Sn.apply(this,arguments)}function Sn(){return(Sn=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",me(t,"POST","/v1/accounts:sendVerificationCode",ve(t,n)));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Pn(){return(Pn=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",we(t,"POST","/v1/accounts:signInWithPhoneNumber",ve(t,n)));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function On(){return(On=h(u().mark((function e(t,n){var r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,we(t,"POST","/v1/accounts:signInWithPhoneNumber",ve(t,n));case 2:if(!(r=e.sent).temporaryProof){e.next=5;break}throw Te(t,"account-exists-with-different-credential",r);case 5:return e.abrupt("return",r);case 6:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var Nn=g({},"USER_NOT_FOUND","user-not-found");
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
function Cn(){return(Cn=h(u().mark((function e(t,n){var r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=Object.assign(Object.assign({},n),{operation:"REAUTH"}),e.abrupt("return",we(t,"POST","/v1/accounts:signInWithPhoneNumber",ve(t,r),Nn));case 2:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var An=function(e){function t(e){var n;return f(this,t),(n=r(this,t,["phone","phone"])).params=e,n}return s(t,e),v(t,[{key:"_getIdTokenResponse",value:function(e){return function(e,t){return Pn.apply(this,arguments)}(e,this._makeVerificationRequest())}},{key:"_linkToIdToken",value:function(e,t){return function(e,t){return On.apply(this,arguments)}(e,Object.assign({idToken:t},this._makeVerificationRequest()))}},{key:"_getReauthenticationResolver",value:function(e){return function(e,t){return Cn.apply(this,arguments)}(e,this._makeVerificationRequest())}},{key:"_makeVerificationRequest",value:function(){var e=this.params,t=e.temporaryProof,n=e.phoneNumber,r=e.verificationId,i=e.verificationCode;return t&&n?{temporaryProof:t,phoneNumber:n}:{sessionInfo:r,code:i}}},{key:"toJSON",value:function(){var e={providerId:this.providerId};return this.params.phoneNumber&&(e.phoneNumber=this.params.phoneNumber),this.params.temporaryProof&&(e.temporaryProof=this.params.temporaryProof),this.params.verificationCode&&(e.verificationCode=this.params.verificationCode),this.params.verificationId&&(e.verificationId=this.params.verificationId),e}}],[{key:"_fromVerification",value:function(e,n){return new t({verificationId:e,verificationCode:n})}},{key:"_fromTokenResponse",value:function(e,n){return new t({phoneNumber:e,temporaryProof:n})}},{key:"fromJSON",value:function(e){"string"==typeof e&&(e=JSON.parse(e));var n=e,r=n.verificationId,i=n.verificationCode,a=n.phoneNumber,s=n.temporaryProof;return i||r||a||s?new t({verificationId:r,verificationCode:i,phoneNumber:a,temporaryProof:s}):null}}])}(Qt);
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */var Ln=function(){function e(t){var n,r,i,a,s,o;f(this,e);var u=x(_(t)),c=null!==(n=u.apiKey)&&void 0!==n?n:null,l=null!==(r=u.oobCode)&&void 0!==r?r:null,p=function(e){switch(e){case"recoverEmail":return"RECOVER_EMAIL";case"resetPassword":return"PASSWORD_RESET";case"signIn":return"EMAIL_SIGNIN";case"verifyEmail":return"VERIFY_EMAIL";case"verifyAndChangeEmail":return"VERIFY_AND_CHANGE_EMAIL";case"revertSecondFactorAddition":return"REVERT_SECOND_FACTOR_ADDITION";default:return null}}(null!==(i=u.mode)&&void 0!==i?i:null);re(c&&l&&p,"argument-error"),this.apiKey=c,this.operation=p,this.code=l,this.continueUrl=null!==(a=u.continueUrl)&&void 0!==a?a:null,this.languageCode=null!==(s=u.languageCode)&&void 0!==s?s:null,this.tenantId=null!==(o=u.tenantId)&&void 0!==o?o:null}return v(e,null,[{key:"parseLink",value:function(t){var n=function(e){var t=x(_(e)).link,n=t?x(_(t)).deep_link_id:null,r=x(_(e)).deep_link_id;return(r?x(_(r)).link:null)||r||n||t||e}(t);try{return new e(n)}catch(r){return null}}}])}(),Un=function(){return v((function e(){f(this,e),this.providerId=e.PROVIDER_ID}),null,[{key:"credential",value:function(e,t){return xn._fromEmailAndPassword(e,t)}},{key:"credentialWithLink",value:function(e,t){var n=Ln.parseLink(t);return re(n,"argument-error"),xn._fromEmailAndCode(e,n.code,n.tenantId)}}])}();
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */Un.PROVIDER_ID="password",Un.EMAIL_PASSWORD_SIGN_IN_METHOD="password",Un.EMAIL_LINK_SIGN_IN_METHOD="emailLink";
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
var Dn=function(){return v((function e(t){f(this,e),this.providerId=t,this.defaultLanguageCode=null,this.customParameters={}}),[{key:"setDefaultLanguage",value:function(e){this.defaultLanguageCode=e}},{key:"setCustomParameters",value:function(e){return this.customParameters=e,this}},{key:"getCustomParameters",value:function(){return this.customParameters}}])}(),Mn=function(e){function t(){var e;return f(this,t),(e=r(this,t,arguments)).scopes=[],e}return s(t,e),v(t,[{key:"addScope",value:function(e){return this.scopes.includes(e)||this.scopes.push(e),this}},{key:"getScopes",value:function(){return m(this.scopes)}}])}(Dn),Vn=function(e){function t(){return f(this,t),r(this,t,arguments)}return s(t,e),v(t,[{key:"credential",value:function(e){return this._credential(Object.assign(Object.assign({},e),{nonce:e.rawNonce}))}},{key:"_credential",value:function(e){return re(e.idToken||e.accessToken,"argument-error"),Tn._fromParams(Object.assign(Object.assign({},e),{providerId:this.providerId,signInMethod:this.providerId}))}}],[{key:"credentialFromJSON",value:function(e){var t="string"==typeof e?JSON.parse(e):e;return re("providerId"in t&&"signInMethod"in t,"argument-error"),Tn._fromParams(t)}},{key:"credentialFromResult",value:function(e){return t.oauthCredentialFromTaggedObject(e)}},{key:"credentialFromError",value:function(e){return t.oauthCredentialFromTaggedObject(e.customData||{})}},{key:"oauthCredentialFromTaggedObject",value:function(e){var n=e._tokenResponse;if(!n)return null;var r=n.oauthIdToken,i=n.oauthAccessToken,a=n.oauthTokenSecret,s=n.pendingToken,o=n.nonce,u=n.providerId;if(!(i||a||r||s))return null;if(!u)return null;try{return new t(u)._credential({idToken:r,accessToken:i,nonce:o,pendingToken:s})}catch(c){return null}}}])}(Mn),jn=function(e){function t(){return f(this,t),r(this,t,["facebook.com"])}return s(t,e),v(t,null,[{key:"credential",value:function(e){return Tn._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}},{key:"credentialFromResult",value:function(e){return t.credentialFromTaggedObject(e)}},{key:"credentialFromError",value:function(e){return t.credentialFromTaggedObject(e.customData||{})}},{key:"credentialFromTaggedObject",value:function(e){var n=e._tokenResponse;if(!n||!("oauthAccessToken"in n))return null;if(!n.oauthAccessToken)return null;try{return t.credential(n.oauthAccessToken)}catch(r){return null}}}])}(Mn);
/**
             * @license
             * Copyright 2019 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */jn.FACEBOOK_SIGN_IN_METHOD="facebook.com",jn.PROVIDER_ID="facebook.com";
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
var Fn=function(e){function t(){var e;return f(this,t),(e=r(this,t,["google.com"])).addScope("profile"),e}return s(t,e),v(t,null,[{key:"credential",value:function(e,n){return Tn._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:n})}},{key:"credentialFromResult",value:function(e){return t.credentialFromTaggedObject(e)}},{key:"credentialFromError",value:function(e){return t.credentialFromTaggedObject(e.customData||{})}},{key:"credentialFromTaggedObject",value:function(e){var n=e._tokenResponse;if(!n)return null;var r=n.oauthIdToken,i=n.oauthAccessToken;if(!r&&!i)return null;try{return t.credential(r,i)}catch(a){return null}}}])}(Mn);Fn.GOOGLE_SIGN_IN_METHOD="google.com",Fn.PROVIDER_ID="google.com";
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
var Wn=function(e){function t(){return f(this,t),r(this,t,["github.com"])}return s(t,e),v(t,null,[{key:"credential",value:function(e){return Tn._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.GITHUB_SIGN_IN_METHOD,accessToken:e})}},{key:"credentialFromResult",value:function(e){return t.credentialFromTaggedObject(e)}},{key:"credentialFromError",value:function(e){return t.credentialFromTaggedObject(e.customData||{})}},{key:"credentialFromTaggedObject",value:function(e){var n=e._tokenResponse;if(!n||!("oauthAccessToken"in n))return null;if(!n.oauthAccessToken)return null;try{return t.credential(n.oauthAccessToken)}catch(r){return null}}}])}(Mn);Wn.GITHUB_SIGN_IN_METHOD="github.com",Wn.PROVIDER_ID="github.com";
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
var Hn=function(e){function t(){return f(this,t),r(this,t,["twitter.com"])}return s(t,e),v(t,null,[{key:"credential",value:function(e,n){return Tn._fromParams({providerId:t.PROVIDER_ID,signInMethod:t.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:n})}},{key:"credentialFromResult",value:function(e){return t.credentialFromTaggedObject(e)}},{key:"credentialFromError",value:function(e){return t.credentialFromTaggedObject(e.customData||{})}},{key:"credentialFromTaggedObject",value:function(e){var n=e._tokenResponse;if(!n)return null;var r=n.oauthAccessToken,i=n.oauthTokenSecret;if(!r||!i)return null;try{return t.credential(r,i)}catch(a){return null}}}])}(Mn);
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
function Gn(e,t){return zn.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function zn(){return(zn=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",we(t,"POST","/v1/accounts:signUp",ve(t,n)));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}Hn.TWITTER_SIGN_IN_METHOD="twitter.com",Hn.PROVIDER_ID="twitter.com";var Kn=function(){function e(t){f(this,e),this.user=t.user,this.providerId=t.providerId,this._tokenResponse=t._tokenResponse,this.operationType=t.operationType}return v(e,null,[{key:"_fromIdTokenResponse",value:(n=h(u().mark((function t(n,r,i){var a,s,o,c,l=arguments;return u().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return a=l.length>3&&void 0!==l[3]&&l[3],t.next=3,ot._fromIdTokenResponse(n,i,a);case 3:return s=t.sent,o=qn(i),c=new e({user:s,providerId:o,_tokenResponse:i,operationType:r}),t.abrupt("return",c);case 7:case"end":return t.stop()}}),t)}))),function(e,t,r){return n.apply(this,arguments)})},{key:"_forOperation",value:(t=h(u().mark((function t(n,r,i){var a;return u().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,n._updateTokensIfNecessary(i,!0);case 2:return a=qn(i),t.abrupt("return",new e({user:n,providerId:a,_tokenResponse:i,operationType:r}));case 4:case"end":return t.stop()}}),t)}))),function(e,n,r){return t.apply(this,arguments)})}]);var t,n}();function qn(e){return e.providerId?e.providerId:"phoneNumber"in e?"phone":null}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Bn(e){return Jn.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Jn(){return(Jn=h(u().mark((function e(t){var n,r,i,a;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!y(t.app)){e.next=2;break}return e.abrupt("return",Promise.reject(ee(t)));case 2:return r=Ot(t),e.next=5,r._initializationPromise;case 5:if(!(null===(n=r.currentUser)||void 0===n?void 0:n.isAnonymous)){e.next=7;break}return e.abrupt("return",new Kn({user:r.currentUser,providerId:null,operationType:"signIn"}));case 7:return e.next=9,Gn(r,{returnSecureToken:!0});case 9:return i=e.sent,e.next=12,Kn._fromIdTokenResponse(r,"signIn",i,!0);case 12:return a=e.sent,e.next=15,r._updateCurrentUser(a.user);case 15:return e.abrupt("return",a);case 16:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var Yn=function(e){function t(e,n,i,a){var s,o;return f(this,t),(s=r(this,t,[n.code,n.message])).operationType=i,s.user=a,Object.setPrototypeOf(s,t.prototype),s.customData={appName:e.name,tenantId:null!==(o=e.tenantId)&&void 0!==o?o:void 0,_serverResponse:n.customData._serverResponse,operationType:i},s}return s(t,e),v(t,null,[{key:"_fromErrorAndOperation",value:function(e,n,r,i){return new t(e,n,r,i)}}])}(E);function Xn(e,t,n,r){return("reauthenticate"===t?n._getReauthenticationResolver(e):n._getIdTokenResponse(e)).catch((function(n){if(n.code==="auth/".concat("multi-factor-auth-required"))throw Yn._fromErrorAndOperation(e,n,t,r);throw n}))}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Qn(e){return new Set(e.map((function(e){return e.providerId})).filter((function(e){return!!e})))}
/**
             * @license
             * Copyright 2019 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Zn(e,t){return $n.apply(this,arguments)}function $n(){return($n=h(u().mark((function e(t,n){var r,i,a,s;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=k(t),e.next=3,nr(!0,r,n);case 3:return e.t0=De,e.t1=r.auth,e.next=7,r.getIdToken();case 7:return e.t2=e.sent,e.t3=[n],e.t4={idToken:e.t2,deleteProvider:e.t3},e.next=12,(0,e.t0)(e.t1,e.t4);case 12:return i=e.sent,a=i.providerUserInfo,s=Qn(a||[]),r.providerData=r.providerData.filter((function(e){return s.has(e.providerId)})),s.has("phone")||(r.phoneNumber=null),e.next=19,r.auth._persistUserIfCurrent(r);case 19:return e.abrupt("return",r);case 20:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function er(e,t){return tr.apply(this,arguments)}function tr(){return tr=h(u().mark((function e(t,n){var r,i,a=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=a.length>2&&void 0!==a[2]&&a[2],e.t0=Ke,e.t1=t,e.t2=n,e.t3=t.auth,e.next=7,t.getIdToken();case 7:return e.t4=e.sent,e.t5=e.t2._linkToIdToken.call(e.t2,e.t3,e.t4),e.t6=r,e.next=12,(0,e.t0)(e.t1,e.t5,e.t6);case 12:return i=e.sent,e.abrupt("return",Kn._forOperation(t,"link",i));case 14:case"end":return e.stop()}}),e)}))),tr.apply(this,arguments)}function nr(e,t,n){return rr.apply(this,arguments)}
/**
             * @license
             * Copyright 2019 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function rr(){return(rr=h(u().mark((function e(t,n,r){var i,a;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Ye(n);case 2:i=Qn(n.providerData),a=!1===t?"provider-already-linked":"no-such-provider",re(i.has(r)===t,n.auth,a);case 5:case"end":return e.stop()}}),e)})))).apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
function ir(){return ir=h(u().mark((function e(t,n){var r,i,a,s,o,c,l=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=l.length>2&&void 0!==l[2]&&l[2],i=t.auth,!y(i.app)){e.next=4;break}return e.abrupt("return",Promise.reject(ee(i)));case 4:return a="reauthenticate",e.prev=5,e.next=8,Ke(t,Xn(i,a,n,t),r);case 8:return re((s=e.sent).idToken,i,"internal-error"),re(o=Ge(s.idToken),i,"internal-error"),c=o.sub,re(t.uid===c,i,"user-mismatch"),e.abrupt("return",Kn._forOperation(t,a,s));case 17:throw e.prev=17,e.t0=e.catch(5),(null===e.t0||void 0===e.t0?void 0:e.t0.code)==="auth/".concat("user-not-found")&&Q(i,"user-mismatch"),e.t0;case 21:case"end":return e.stop()}}),e,null,[[5,17]])}))),ir.apply(this,arguments)}function ar(e,t){return sr.apply(this,arguments)}function sr(){return sr=h(u().mark((function e(t,n){var r,i,a,s,o=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=o.length>2&&void 0!==o[2]&&o[2],!y(t.app)){e.next=3;break}return e.abrupt("return",Promise.reject(ee(t)));case 3:return i="signIn",e.next=6,Xn(t,i,n);case 6:return a=e.sent,e.next=9,Kn._fromIdTokenResponse(t,i,a);case 9:if(s=e.sent,r){e.next=13;break}return e.next=13,t._updateCurrentUser(s.user);case 13:return e.abrupt("return",s);case 14:case"end":return e.stop()}}),e)}))),sr.apply(this,arguments)}function or(e,t){return ur.apply(this,arguments)}function ur(){return(ur=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",ar(Ot(t),n));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function cr(e,t){return lr.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function lr(){return(lr=h(u().mark((function e(t,n){var r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=k(t),e.next=3,nr(!1,r,n.providerId);case 3:return e.abrupt("return",er(r,n));case 4:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function pr(e,t){return hr.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function hr(){return(hr=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",we(t,"POST","/v1/accounts:signInWithCustomToken",ve(t,n)));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function fr(e,t){return dr.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function dr(){return(dr=h(u().mark((function e(t,n){var r,i,a;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!y(t.app)){e.next=2;break}return e.abrupt("return",Promise.reject(ee(t)));case 2:return r=Ot(t),e.next=5,pr(r,{token:n,returnSecureToken:!0});case 5:return i=e.sent,e.next=8,Kn._fromIdTokenResponse(r,"signIn",i);case 8:return a=e.sent,e.next=11,r._updateCurrentUser(a.user);case 11:return e.abrupt("return",a);case 12:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function vr(e,t,n){var r;re((null===(r=n.url)||void 0===r?void 0:r.length)>0,e,"invalid-continue-uri"),re(void 0===n.dynamicLinkDomain||n.dynamicLinkDomain.length>0,e,"invalid-dynamic-link-domain"),re(void 0===n.linkDomain||n.linkDomain.length>0,e,"invalid-hosting-link-domain"),t.continueUrl=n.url,t.dynamicLinkDomain=n.dynamicLinkDomain,t.linkDomain=n.linkDomain,t.canHandleCodeInApp=n.handleCodeInApp,n.iOS&&(re(n.iOS.bundleId.length>0,e,"missing-ios-bundle-id"),t.iOSBundleId=n.iOS.bundleId),n.android&&(re(n.android.packageName.length>0,e,"missing-android-pkg-name"),t.androidInstallApp=n.android.installApp,t.androidMinimumVersionCode=n.android.minimumVersion,t.androidPackageName=n.android.packageName)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function mr(e){return kr.apply(this,arguments)}function kr(){return(kr=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!(n=Ot(t))._getPasswordPolicyInternal()){e.next=4;break}return e.next=4,n._updatePasswordPolicy();case 4:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function yr(e,t,n){return gr.apply(this,arguments)}function gr(){return(gr=h(u().mark((function e(t,n,r){var i,a;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=Ot(t),a={requestType:"PASSWORD_RESET",email:n,clientType:"CLIENT_TYPE_WEB"},r&&vr(i,a,r),e.next=5,zt(i,a,"getOobCode",fn,"EMAIL_PASSWORD_PROVIDER");case 5:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function wr(e,t,n){return br.apply(this,arguments)}function br(){return br=h(u().mark((function e(t,n,r){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Zt(k(t),{oobCode:n,newPassword:r}).catch(function(){var e=h(u().mark((function e(n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:throw n.code==="auth/".concat("password-does-not-meet-requirements")&&mr(t),n;case 2:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}());case 2:case"end":return e.stop()}}),e)}))),br.apply(this,arguments)}function Ir(e,t){return xr.apply(this,arguments)}function xr(){return(xr=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,an(k(t),{oobCode:n});case 2:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function _r(e,t,n){return Er.apply(this,arguments)}function Er(){return(Er=h(u().mark((function e(t,n,r){var i,a,s,o;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!y(t.app)){e.next=2;break}return e.abrupt("return",Promise.reject(ee(t)));case 2:return i=Ot(t),a=zt(i,{returnSecureToken:!0,email:n,password:r,clientType:"CLIENT_TYPE_WEB"},"signUpPassword",Gn,"EMAIL_PASSWORD_PROVIDER"),e.next=7,a.catch((function(e){throw e.code==="auth/".concat("password-does-not-meet-requirements")&&mr(t),e}));case 7:return s=e.sent,e.next=10,Kn._fromIdTokenResponse(i,"signIn",s);case 10:return o=e.sent,e.next=13,i._updateCurrentUser(o.user);case 13:return e.abrupt("return",o);case 14:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Tr(e,t,n){return y(e.app)?Promise.reject(ee(e)):or(k(e),Un.credential(t,n)).catch(function(){var t=h(u().mark((function t(n){return u().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:throw n.code==="auth/".concat("password-does-not-meet-requirements")&&mr(e),n;case 2:case"end":return t.stop()}}),t)})));return function(e){return t.apply(this,arguments)}}())}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Rr(e,t,n){return Sr.apply(this,arguments)}function Sr(){return(Sr=h(u().mark((function e(t,n,r){var i,a,s;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return s=function(e,t){re(t.handleCodeInApp,i,"argument-error"),t&&vr(i,e,t)},i=Ot(t),s(a={requestType:"EMAIL_SIGNIN",email:n,clientType:"CLIENT_TYPE_WEB"},r),e.next=6,zt(i,a,"getOobCode",vn,"EMAIL_PASSWORD_PROVIDER");case 6:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Pr(e,t,n){return Or.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Or(){return(Or=h(u().mark((function e(t,n,r){var i,a;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!y(t.app)){e.next=2;break}return e.abrupt("return",Promise.reject(ee(t)));case 2:return i=k(t),re((a=Un.credentialWithLink(n,r||se()))._tenantId===(i.tenantId||null),i,"tenant-id-mismatch"),e.abrupt("return",or(i,a));case 6:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Nr(e,t){return Cr.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Cr(){return(Cr=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",me(t,"POST","/v1/accounts:createAuthUri",ve(t,n)));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Ar(e,t){return Lr.apply(this,arguments)}function Lr(){return(Lr=h(u().mark((function e(t,n){var r,i,a,s;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=oe()?se():"http://localhost",i={identifier:n,continueUri:r},e.next=4,Nr(k(t),i);case 4:return a=e.sent,s=a.signinMethods,e.abrupt("return",s||[]);case 7:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Ur(e,t){return Dr.apply(this,arguments)}function Dr(){return(Dr=h(u().mark((function e(t,n){var r,i,a,s;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=k(t),e.next=3,t.getIdToken();case 3:return i=e.sent,a={requestType:"VERIFY_EMAIL",idToken:i},n&&vr(r.auth,a,n),e.next=8,pn(r.auth,a);case 8:if(s=e.sent,s.email===t.email){e.next=13;break}return e.next=13,t.reload();case 13:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Mr(e,t,n){return Vr.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Vr(){return(Vr=h(u().mark((function e(t,n,r){var i,a,s,o;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=k(t),e.next=3,t.getIdToken();case 3:return a=e.sent,s={requestType:"VERIFY_AND_CHANGE_EMAIL",idToken:a,newEmail:n},r&&vr(i.auth,s,r),e.next=8,kn(i.auth,s);case 8:if(o=e.sent,o.email===t.email){e.next=13;break}return e.next=13,t.reload();case 13:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function jr(e,t){return Fr.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Fr(){return(Fr=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",me(t,"POST","/v1/accounts:update",n));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Wr(e,t){return Hr.apply(this,arguments)}function Hr(){return(Hr=h(u().mark((function e(t,n){var r,i,a,s,o,c,l;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=n.displayName,i=n.photoURL,void 0!==r||void 0!==i){e.next=3;break}return e.abrupt("return");case 3:return a=k(t),e.next=6,a.getIdToken();case 6:return s=e.sent,o={idToken:s,displayName:r,photoUrl:i,returnSecureToken:!0},e.next=10,Ke(a,jr(a.auth,o));case 10:return c=e.sent,a.displayName=c.displayName||null,a.photoURL=c.photoUrl||null,(l=a.providerData.find((function(e){return"password"===e.providerId})))&&(l.displayName=a.displayName,l.photoURL=a.photoURL),e.next=17,a._updateTokensIfNecessary(c);case 17:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Gr(e,t,n){return zr.apply(this,arguments)}
/**
             * @license
             * Copyright 2019 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function zr(){return(zr=h(u().mark((function e(t,n,r){var i,a,s,o;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=t.auth,e.next=3,t.getIdToken();case 3:return a=e.sent,s={idToken:a,returnSecureToken:!0},n&&(s.email=n),r&&(s.password=r),e.next=9,Ke(t,en(i,s));case 9:return o=e.sent,e.next=12,t._updateTokensIfNecessary(o,!0);case 12:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var Kr=v((function e(t,n){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:{};f(this,e),this.isNewUser=t,this.providerId=n,this.profile=r})),qr=function(e){function t(e,n,i,a){var s;return f(this,t),(s=r(this,t,[e,n,i])).username=a,s}return s(t,e),v(t)}(Kr),Br=function(e){function t(e,n){return f(this,t),r(this,t,[e,"facebook.com",n])}return s(t,e),v(t)}(Kr),Jr=function(e){function t(e,n){return f(this,t),r(this,t,[e,"github.com",n,"string"==typeof(null==n?void 0:n.login)?null==n?void 0:n.login:null])}return s(t,e),v(t)}(qr),Yr=function(e){function t(e,n){return f(this,t),r(this,t,[e,"google.com",n])}return s(t,e),v(t)}(Kr),Xr=function(e){function t(e,n,i){return f(this,t),r(this,t,[e,"twitter.com",n,i])}return s(t,e),v(t)}(qr);function Qr(e){var t=e.user,n=e._tokenResponse;return t.isAnonymous&&!n?{providerId:null,isNewUser:!1,profile:null}:function(e){var t,n;if(!e)return null;var r=e.providerId,i=e.rawUserInfo?JSON.parse(e.rawUserInfo):{},a=e.isNewUser||"identitytoolkit#SignupNewUserResponse"===e.kind;if(!r&&(null==e?void 0:e.idToken)){var s=null===(n=null===(t=Ge(e.idToken))||void 0===t?void 0:t.firebase)||void 0===n?void 0:n.sign_in_provider;if(s)return new Kr(a,"anonymous"!==s&&"custom"!==s?s:null)}if(!r)return null;switch(r){case"facebook.com":return new Br(a,i);case"github.com":return new Jr(a,i);case"google.com":return new Yr(a,i);case"twitter.com":return new Xr(a,i,e.screenName||null);case"custom":case"anonymous":return new Kr(a,null);default:return new Kr(a,r,i)}}(n)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Zr(e,t){return k(e).setPersistence(t)}function $r(e,t){return Ot(e).revokeAccessToken(t)}function ei(e){return ti.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function ti(){return(ti=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",k(t).delete());case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function ni(e,t){return me(e,"POST","/v2/accounts/mfaEnrollment:start",ve(e,t))}var ri="__sak",ii=function(){return v((function e(t,n){f(this,e),this.storageRetriever=t,this.type=n}),[{key:"_isAvailable",value:function(){try{return this.storage?(this.storage.setItem(ri,"1"),this.storage.removeItem(ri),Promise.resolve(!0)):Promise.resolve(!1)}catch(e){return Promise.resolve(!1)}}},{key:"_set",value:function(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}},{key:"_get",value:function(e){var t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}},{key:"_remove",value:function(e){return this.storage.removeItem(e),Promise.resolve()}},{key:"storage",get:function(){return this.storageRetriever()}}])}(),ai=function(e){function n(){var e;return f(this,n),(e=r(this,n,[function(){return window.localStorage},"LOCAL"])).boundEventHandler=function(t,n){return e.onStorageEvent(t,n)},e.listeners={},e.localCache={},e.pollTimer=null,e.fallbackToPolling=xt(),e._shouldAllowMigration=!0,e}return s(n,e),v(n,[{key:"forAllChangedKeys",value:function(e){for(var t=0,n=Object.keys(this.listeners);t<n.length;t++){var r=n[t],i=this.storage.getItem(r),a=this.localCache[r];i!==a&&e(r,a,i)}}},{key:"onStorageEvent",value:function(e){var t=this,n=arguments.length>1&&void 0!==arguments[1]&&arguments[1];if(e.key){var r=e.key;n?this.detachListener():this.stopPolling();var i=function(){var e=t.storage.getItem(r);(n||t.localCache[r]!==e)&&t.notifyListeners(r,e)},a=this.storage.getItem(r);N()&&10===document.documentMode&&a!==e.newValue&&e.newValue!==e.oldValue?setTimeout(i,10):i()}else this.forAllChangedKeys((function(e,n,r){t.notifyListeners(e,r)}))}},{key:"notifyListeners",value:function(e,t){this.localCache[e]=t;var n=this.listeners[e];if(n)for(var r=0,i=Array.from(n);r<i.length;r++){(0,i[r])(t?JSON.parse(t):t)}}},{key:"startPolling",value:function(){var e=this;this.stopPolling(),this.pollTimer=setInterval((function(){e.forAllChangedKeys((function(t,n,r){e.onStorageEvent(new StorageEvent("storage",{key:t,oldValue:n,newValue:r}),!0)}))}),1e3)}},{key:"stopPolling",value:function(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}},{key:"attachListener",value:function(){window.addEventListener("storage",this.boundEventHandler)}},{key:"detachListener",value:function(){window.removeEventListener("storage",this.boundEventHandler)}},{key:"_addListener",value:function(e,t){0===Object.keys(this.listeners).length&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}},{key:"_removeListener",value:function(e,t){this.listeners[e]&&(this.listeners[e].delete(t),0===this.listeners[e].size&&delete this.listeners[e]),0===Object.keys(this.listeners).length&&(this.detachListener(),this.stopPolling())}},{key:"_set",value:(o=h(u().mark((function e(r,i){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t(n,"_set",this,3)([r,i]);case 2:this.localCache[r]=JSON.stringify(i);case 3:case"end":return e.stop()}}),e,this)}))),function(e,t){return o.apply(this,arguments)})},{key:"_get",value:(a=h(u().mark((function e(r){var i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t(n,"_get",this,3)([r]);case 2:return i=e.sent,this.localCache[r]=JSON.stringify(i),e.abrupt("return",i);case 5:case"end":return e.stop()}}),e,this)}))),function(e){return a.apply(this,arguments)})},{key:"_remove",value:(i=h(u().mark((function e(r){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t(n,"_remove",this,3)([r]);case 2:delete this.localCache[r];case 3:case"end":return e.stop()}}),e,this)}))),function(e){return i.apply(this,arguments)})}]);var i,a,o}(ii);
/**
             * @license
             * Copyright 2019 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */ai.type="LOCAL";var si=ai,oi=function(e){function t(){return f(this,t),r(this,t,[function(){return window.sessionStorage},"SESSION"])}return s(t,e),v(t,[{key:"_addListener",value:function(e,t){}},{key:"_removeListener",value:function(e,t){}}])}(ii);
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */oi.type="SESSION";var ui=oi;
/**
             * @license
             * Copyright 2019 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function ci(e){return Promise.all(e.map(function(){var e=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.prev=0,e.next=3,t;case 3:return n=e.sent,e.abrupt("return",{fulfilled:!0,value:n});case 7:return e.prev=7,e.t0=e.catch(0),e.abrupt("return",{fulfilled:!1,reason:e.t0});case 10:case"end":return e.stop()}}),e,null,[[0,7]])})));return function(t){return e.apply(this,arguments)}}()))}
/**
             * @license
             * Copyright 2019 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */var li=function(){function e(t){f(this,e),this.eventTarget=t,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}return v(e,[{key:"isListeningto",value:function(e){return this.eventTarget===e}},{key:"handleEvent",value:(t=h(u().mark((function e(t){var n,r,i,a,s,o,c,l;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=(n=t).data,i=r.eventId,a=r.eventType,s=r.data,null==(o=this.handlersMap[a])?void 0:o.size){e.next=5;break}return e.abrupt("return");case 5:return n.ports[0].postMessage({status:"ack",eventId:i,eventType:a}),c=Array.from(o).map(function(){var e=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",t(n.origin,s));case 1:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}()),e.next=9,ci(c);case 9:l=e.sent,n.ports[0].postMessage({status:"done",eventId:i,eventType:a,response:l});case 11:case"end":return e.stop()}}),e,this)}))),function(e){return t.apply(this,arguments)})},{key:"_subscribe",value:function(e,t){0===Object.keys(this.handlersMap).length&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}},{key:"_unsubscribe",value:function(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),t&&0!==this.handlersMap[e].size||delete this.handlersMap[e],0===Object.keys(this.handlersMap).length&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}],[{key:"_getInstance",value:function(t){var n=this.receivers.find((function(e){return e.isListeningto(t)}));if(n)return n;var r=new e(t);return this.receivers.push(r),r}}]);var t}();
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
function pi(){for(var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:10,n="",r=0;r<t;r++)n+=Math.floor(10*Math.random());return e+n}
/**
             * @license
             * Copyright 2019 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */li.receivers=[];var hi=function(){return v((function e(t){f(this,e),this.target=t,this.handlers=new Set}),[{key:"removeMessageHandler",value:function(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}},{key:"_send",value:(e=h(u().mark((function e(t,n){var r,i,a,s,o=this,c=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=c.length>2&&void 0!==c[2]?c[2]:50,i="undefined"!=typeof MessageChannel?new MessageChannel:null){e.next=4;break}throw new Error("connection_unavailable");case 4:return e.abrupt("return",new Promise((function(e,u){var c=pi("",20);i.port1.start();var l=setTimeout((function(){u(new Error("unsupported_event"))}),r);s={messageChannel:i,onMessage:function(t){var n=t;if(n.data.eventId===c)switch(n.data.status){case"ack":clearTimeout(l),a=setTimeout((function(){u(new Error("timeout"))}),3e3);break;case"done":clearTimeout(a),e(n.data.response);break;default:clearTimeout(l),clearTimeout(a),u(new Error("invalid_response"))}}},o.handlers.add(s),i.port1.addEventListener("message",s.onMessage),o.target.postMessage({eventType:t,eventId:c,data:n},[i.port2])})).finally((function(){s&&o.removeMessageHandler(s)})));case 5:case"end":return e.stop()}}),e)}))),function(t,n){return e.apply(this,arguments)})}]);var e}();
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function fi(){return window}function di(e){fi().location.href=e}
/**
             * @license
             * Copyright 2020 Google LLC.
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function vi(){return void 0!==fi().WorkerGlobalScope&&"function"==typeof fi().importScripts}function mi(){return ki.apply(this,arguments)}function ki(){return(ki=h(u().mark((function e(){var t;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(null===navigator||void 0===navigator?void 0:navigator.serviceWorker){e.next=2;break}return e.abrupt("return",null);case 2:return e.prev=2,e.next=5,navigator.serviceWorker.ready;case 5:return t=e.sent,e.abrupt("return",t.active);case 9:return e.prev=9,e.t0=e.catch(2),e.abrupt("return",null);case 12:case"end":return e.stop()}}),e,null,[[2,9]])})))).apply(this,arguments)}
/**
             * @license
             * Copyright 2019 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
var yi="firebaseLocalStorageDb",gi="firebaseLocalStorage",wi="fbase_key",bi=function(){return v((function e(t){f(this,e),this.request=t}),[{key:"toPromise",value:function(){var e=this;return new Promise((function(t,n){e.request.addEventListener("success",(function(){t(e.request.result)})),e.request.addEventListener("error",(function(){n(e.request.error)}))}))}}])}();function Ii(e,t){return e.transaction([gi],t?"readwrite":"readonly").objectStore(gi)}function xi(){var e=indexedDB.deleteDatabase(yi);return new bi(e).toPromise()}function _i(){var e=indexedDB.open(yi,1);return new Promise((function(t,n){e.addEventListener("error",(function(){n(e.error)})),e.addEventListener("upgradeneeded",(function(){var t=e.result;try{t.createObjectStore(gi,{keyPath:wi})}catch(r){n(r)}})),e.addEventListener("success",h(u().mark((function n(){var r;return u().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if((r=e.result).objectStoreNames.contains(gi)){n.next=12;break}return r.close(),n.next=5,xi();case 5:return n.t0=t,n.next=8,_i();case 8:n.t1=n.sent,(0,n.t0)(n.t1),n.next=13;break;case 12:t(r);case 13:case"end":return n.stop()}}),n)}))))}))}function Ei(e,t,n){return Ti.apply(this,arguments)}function Ti(){return(Ti=h(u().mark((function e(t,n,r){var i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=Ii(t,!0).put(g(g({},wi,n),"value",r)),e.abrupt("return",new bi(i).toPromise());case 2:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Ri(e,t){return Si.apply(this,arguments)}function Si(){return(Si=h(u().mark((function e(t,n){var r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=Ii(t,!1).get(n),e.next=3,new bi(r).toPromise();case 3:return i=e.sent,e.abrupt("return",void 0===i?null:i.value);case 5:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Pi(e,t){var n=Ii(e,!0).delete(t);return new bi(n).toPromise()}var Oi=function(){return v((function e(){f(this,e),this.type="LOCAL",this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then((function(){}),(function(){}))}),[{key:"_openDb",value:(m=h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!this.db){e.next=2;break}return e.abrupt("return",this.db);case 2:return e.next=4,_i();case 4:return this.db=e.sent,e.abrupt("return",this.db);case 6:case"end":return e.stop()}}),e,this)}))),function(){return m.apply(this,arguments)})},{key:"_withRetries",value:(d=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n=0;case 1:return e.prev=2,e.next=5,this._openDb();case 5:return r=e.sent,e.next=8,t(r);case 8:return e.abrupt("return",e.sent);case 11:if(e.prev=11,e.t0=e.catch(2),!(n++>3)){e.next=15;break}throw e.t0;case 15:this.db&&(this.db.close(),this.db=void 0);case 16:e.next=1;break;case 18:case"end":return e.stop()}}),e,this,[[2,11]])}))),function(e){return d.apply(this,arguments)})},{key:"initializeServiceWorkerMessaging",value:(p=h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",vi()?this.initializeReceiver():this.initializeSender());case 1:case"end":return e.stop()}}),e,this)}))),function(){return p.apply(this,arguments)})},{key:"initializeReceiver",value:(c=h(u().mark((function e(){var t=this;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.receiver=li._getInstance(vi()?self:null),this.receiver._subscribe("keyChanged",function(){var e=h(u().mark((function e(n,r){var i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,t._poll();case 2:return i=e.sent,e.abrupt("return",{keyProcessed:i.includes(r.key)});case 4:case"end":return e.stop()}}),e)})));return function(t,n){return e.apply(this,arguments)}}()),this.receiver._subscribe("ping",function(){var e=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",["keyChanged"]);case 1:case"end":return e.stop()}}),e)})));return function(t,n){return e.apply(this,arguments)}}());case 3:case"end":return e.stop()}}),e,this)}))),function(){return c.apply(this,arguments)})},{key:"initializeSender",value:(o=h(u().mark((function e(){var t,n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,mi();case 2:if(this.activeServiceWorker=e.sent,this.activeServiceWorker){e.next=5;break}return e.abrupt("return");case 5:return this.sender=new hi(this.activeServiceWorker),e.next=8,this.sender._send("ping",{},800);case 8:if(r=e.sent){e.next=11;break}return e.abrupt("return");case 11:(null===(t=r[0])||void 0===t?void 0:t.fulfilled)&&(null===(n=r[0])||void 0===n?void 0:n.value.includes("keyChanged"))&&(this.serviceWorkerReceiverAvailable=!0);case 12:case"end":return e.stop()}}),e,this)}))),function(){return o.apply(this,arguments)})},{key:"notifyServiceWorker",value:(s=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.sender&&this.activeServiceWorker&&(n=void 0,((null===(n=null===navigator||void 0===navigator?void 0:navigator.serviceWorker)||void 0===n?void 0:n.controller)||null)===this.activeServiceWorker)){e.next=2;break}return e.abrupt("return");case 2:return e.prev=2,e.next=5,this.sender._send("keyChanged",{key:t},this.serviceWorkerReceiverAvailable?800:50);case 5:e.next=9;break;case 7:e.prev=7,e.t0=e.catch(2);case 9:case"end":return e.stop()}var n}),e,this,[[2,7]])}))),function(e){return s.apply(this,arguments)})},{key:"_isAvailable",value:(a=h(u().mark((function e(){var t;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.prev=0,indexedDB){e.next=3;break}return e.abrupt("return",!1);case 3:return e.next=5,_i();case 5:return t=e.sent,e.next=8,Ei(t,ri,"1");case 8:return e.next=10,Pi(t,ri);case 10:return e.abrupt("return",!0);case 13:e.prev=13,e.t0=e.catch(0);case 15:return e.abrupt("return",!1);case 16:case"end":return e.stop()}}),e,null,[[0,13]])}))),function(){return a.apply(this,arguments)})},{key:"_withPendingWrite",value:(i=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.pendingWrites++,e.prev=1,e.next=4,t();case 4:return e.prev=4,this.pendingWrites--,e.finish(4);case 7:case"end":return e.stop()}}),e,this,[[1,,4,7]])}))),function(e){return i.apply(this,arguments)})},{key:"_set",value:(r=h(u().mark((function e(t,n){var r=this;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",this._withPendingWrite(h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r._withRetries((function(e){return Ei(e,t,n)}));case 2:return r.localCache[t]=n,e.abrupt("return",r.notifyServiceWorker(t));case 4:case"end":return e.stop()}}),e)})))));case 1:case"end":return e.stop()}}),e,this)}))),function(e,t){return r.apply(this,arguments)})},{key:"_get",value:(n=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this._withRetries((function(e){return Ri(e,t)}));case 2:return n=e.sent,this.localCache[t]=n,e.abrupt("return",n);case 5:case"end":return e.stop()}}),e,this)}))),function(e){return n.apply(this,arguments)})},{key:"_remove",value:(t=h(u().mark((function e(t){var n=this;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",this._withPendingWrite(h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n._withRetries((function(e){return Pi(e,t)}));case 2:return delete n.localCache[t],e.abrupt("return",n.notifyServiceWorker(t));case 4:case"end":return e.stop()}}),e)})))));case 1:case"end":return e.stop()}}),e,this)}))),function(e){return t.apply(this,arguments)})},{key:"_poll",value:(e=h(u().mark((function e(){var t,n,r,i,a,s,o,c,p,h,f;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this._withRetries((function(e){var t=Ii(e,!1).getAll();return new bi(t).toPromise()}));case 2:if(t=e.sent){e.next=5;break}return e.abrupt("return",[]);case 5:if(0===this.pendingWrites){e.next=7;break}return e.abrupt("return",[]);case 7:if(n=[],r=new Set,0!==t.length){i=l(t);try{for(i.s();!(a=i.n()).done;)s=a.value,o=s.fbase_key,c=s.value,r.add(o),JSON.stringify(this.localCache[o])!==JSON.stringify(c)&&(this.notifyListeners(o,c),n.push(o))}catch(u){i.e(u)}finally{i.f()}}for(p=0,h=Object.keys(this.localCache);p<h.length;p++)f=h[p],this.localCache[f]&&!r.has(f)&&(this.notifyListeners(f,null),n.push(f));return e.abrupt("return",n);case 12:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)})},{key:"notifyListeners",value:function(e,t){this.localCache[e]=t;var n=this.listeners[e];if(n)for(var r=0,i=Array.from(n);r<i.length;r++){(0,i[r])(t)}}},{key:"startPolling",value:function(){var e=this;this.stopPolling(),this.pollTimer=setInterval(h(u().mark((function t(){return u().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.abrupt("return",e._poll());case 1:case"end":return t.stop()}}),t)}))),800)}},{key:"stopPolling",value:function(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}},{key:"_addListener",value:function(e,t){0===Object.keys(this.listeners).length&&this.startPolling(),this.listeners[e]||(this.listeners[e]=new Set,this._get(e)),this.listeners[e].add(t)}},{key:"_removeListener",value:function(e,t){this.listeners[e]&&(this.listeners[e].delete(t),0===this.listeners[e].size&&delete this.listeners[e]),0===Object.keys(this.listeners).length&&this.stopPolling()}}]);var e,t,n,r,i,a,s,o,c,p,d,m}();Oi.type="LOCAL";var Ni=Oi;
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Ci(e,t){return me(e,"POST","/v2/accounts/mfaSignIn:start",ve(e,t))}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */var Ai=Lt("rcb"),Li=new ce(3e4,6e4),Ui=function(){return v((function e(){var t;f(this,e),this.hostLanguage="",this.counter=0,this.librarySeparatelyLoaded=!!(null===(t=fi().grecaptcha)||void 0===t?void 0:t.render)}),[{key:"load",value:function(e){var t=this,n=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"";return re(function(e){return e.length<=6&&/^\s*[a-zA-Z0-9\-]*\s*$/.test(e)}(n),e,"argument-error"),this.shouldResolveImmediately(n)&&Re(fi().grecaptcha)?Promise.resolve(fi().grecaptcha):new Promise((function(r,i){var a=fi().setTimeout((function(){i(Z(e,"network-request-failed"))}),Li.get());fi()[Ai]=function(){fi().clearTimeout(a),delete fi()[Ai];var s=fi().grecaptcha;if(s&&Re(s)){var o=s.render;s.render=function(e,n){var r=o(e,n);return t.counter++,r},t.hostLanguage=n,r(s)}else i(Z(e,"internal-error"))},At("".concat(Ct.recaptchaV2Script,"?").concat(I({onload:Ai,render:"explicit",hl:n}))).catch((function(){clearTimeout(a),i(Z(e,"internal-error"))}))}))}},{key:"clearedOneInstance",value:function(){this.counter--}},{key:"shouldResolveImmediately",value:function(e){var t;return!!(null===(t=fi().grecaptcha)||void 0===t?void 0:t.render)&&(e===this.hostLanguage||this.counter>0||this.librarySeparatelyLoaded)}}])}();var Di=function(){return v((function e(){f(this,e)}),[{key:"load",value:(e=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",new Dt(t));case 1:case"end":return e.stop()}}),e)}))),function(t){return e.apply(this,arguments)})},{key:"clearedOneInstance",value:function(){}}]);var e}(),Mi="recaptcha",Vi={theme:"light",type:"image"},ji=function(){return v((function e(t,n){var r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:Object.assign({},Vi);f(this,e),this.parameters=r,this.type=Mi,this.destroyed=!1,this.widgetId=null,this.tokenChangeListeners=new Set,this.renderPromise=null,this.recaptcha=null,this.auth=Ot(t),this.isInvisible="invisible"===this.parameters.size,re("undefined"!=typeof document,this.auth,"operation-not-supported-in-this-environment");var i="string"==typeof n?document.getElementById(n):n;re(i,this.auth,"argument-error"),this.container=i,this.parameters.callback=this.makeTokenCallback(this.parameters.callback),this._recaptchaLoader=this.auth.settings.appVerificationDisabledForTesting?new Di:new Ui,this.validateStartingState()}),[{key:"verify",value:(n=h(u().mark((function e(){var t,n,r,i=this;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.assertNotDestroyed(),e.next=3,this.render();case 3:if(t=e.sent,n=this.getAssertedRecaptcha(),!(r=n.getResponse(t))){e.next=8;break}return e.abrupt("return",r);case 8:return e.abrupt("return",new Promise((function(e){var r=function(t){t&&(i.tokenChangeListeners.delete(r),e(t))};i.tokenChangeListeners.add(r),i.isInvisible&&n.execute(t)})));case 9:case"end":return e.stop()}}),e,this)}))),function(){return n.apply(this,arguments)})},{key:"render",value:function(){var e=this;try{this.assertNotDestroyed()}catch(t){return Promise.reject(t)}return this.renderPromise||(this.renderPromise=this.makeRenderPromise().catch((function(t){throw e.renderPromise=null,t}))),this.renderPromise}},{key:"_reset",value:function(){this.assertNotDestroyed(),null!==this.widgetId&&this.getAssertedRecaptcha().reset(this.widgetId)}},{key:"clear",value:function(){var e=this;this.assertNotDestroyed(),this.destroyed=!0,this._recaptchaLoader.clearedOneInstance(),this.isInvisible||this.container.childNodes.forEach((function(t){e.container.removeChild(t)}))}},{key:"validateStartingState",value:function(){re(!this.parameters.sitekey,this.auth,"argument-error"),re(this.isInvisible||!this.container.hasChildNodes(),this.auth,"argument-error"),re("undefined"!=typeof document,this.auth,"operation-not-supported-in-this-environment")}},{key:"makeTokenCallback",value:function(e){var t=this;return function(n){if(t.tokenChangeListeners.forEach((function(e){return e(n)})),"function"==typeof e)e(n);else if("string"==typeof e){var r=fi()[e];"function"==typeof r&&r(n)}}}},{key:"assertNotDestroyed",value:function(){re(!this.destroyed,this.auth,"internal-error")}},{key:"makeRenderPromise",value:(t=h(u().mark((function e(){var t,n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.init();case 2:return this.widgetId||(t=this.container,this.isInvisible||(n=document.createElement("div"),t.appendChild(n),t=n),this.widgetId=this.getAssertedRecaptcha().render(t,this.parameters)),e.abrupt("return",this.widgetId);case 4:case"end":return e.stop()}}),e,this)}))),function(){return t.apply(this,arguments)})},{key:"init",value:(e=h(u().mark((function e(){var t;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return re(oe()&&!vi(),this.auth,"internal-error"),e.next=3,Fi();case 3:return e.next=5,this._recaptchaLoader.load(this.auth,this.auth.languageCode||void 0);case 5:return this.recaptcha=e.sent,e.next=8,Oe(this.auth);case 8:re(t=e.sent,this.auth,"internal-error"),this.parameters.sitekey=t;case 11:case"end":return e.stop()}}),e,this)}))),function(){return e.apply(this,arguments)})},{key:"getAssertedRecaptcha",value:function(){return re(this.recaptcha,this.auth,"internal-error"),this.recaptcha}}]);var e,t,n}();
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Fi(){var e=null;return new Promise((function(t){"complete"!==document.readyState?(e=function(){return t()},window.addEventListener("load",e)):t()})).catch((function(t){throw e&&window.removeEventListener("load",e),t}))}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */var Wi=function(){return v((function e(t,n){f(this,e),this.verificationId=t,this.onConfirmation=n}),[{key:"confirm",value:function(e){var t=An._fromVerification(this.verificationId,e);return this.onConfirmation(t)}}])}();function Hi(e,t,n){return Gi.apply(this,arguments)}function Gi(){return(Gi=h(u().mark((function e(t,n,r){var i,a;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!y(t.app)){e.next=2;break}return e.abrupt("return",Promise.reject(ee(t)));case 2:return i=Ot(t),e.next=5,qi(i,n,k(r));case 5:return a=e.sent,e.abrupt("return",new Wi(a,(function(e){return or(i,e)})));case 7:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function zi(e,t,n){return Ki.apply(this,arguments)}function Ki(){return(Ki=h(u().mark((function e(t,n,r){var i,a;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=k(t),e.next=3,nr(!1,i,"phone");case 3:return e.next=5,qi(i.auth,n,k(r));case 5:return a=e.sent,e.abrupt("return",new Wi(a,(function(e){return cr(i,e)})));case 7:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function qi(e,t,n){return Bi.apply(this,arguments)}function Bi(){return Bi=h(u().mark((function e(t,n,r){var i,a,s,o,c,l,p,f,d,v,m,k,y,g,w,b;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(t._getRecaptchaConfig()){e.next=9;break}return e.prev=1,e.next=4,qt(t);case 4:e.next=9;break;case 6:e.prev=6,e.t0=e.catch(1),console.log("Failed to initialize reCAPTCHA Enterprise config. Triggering the reCAPTCHA v2 verification.");case 9:if(e.prev=9,!("session"in(a="string"==typeof n?{phoneNumber:n}:n))){e.next=36;break}if(s=a.session,!("phoneNumber"in a)){e.next=24;break}return re("enroll"===s.type,t,"internal-error"),o={idToken:s.credential,phoneEnrollmentInfo:{phoneNumber:a.phoneNumber,clientType:"CLIENT_TYPE_WEB"}},c=function(){var e=h(u().mark((function e(t,n){var i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n.phoneEnrollmentInfo.captchaResponse!==Ft){e.next=6;break}return re((null==r?void 0:r.type)===Mi,t,"argument-error"),e.next=4,Ji(t,n,r);case 4:return i=e.sent,e.abrupt("return",ni(t,i));case 6:return e.abrupt("return",ni(t,n));case 7:case"end":return e.stop()}}),e)})));return function(t,n){return e.apply(this,arguments)}}(),l=zt(t,o,"mfaSmsEnrollment",c,"PHONE_PROVIDER"),e.next=20,l.catch((function(e){return Promise.reject(e)}));case 20:return p=e.sent,e.abrupt("return",p.phoneSessionInfo.sessionInfo);case 24:return re("signin"===s.type,t,"internal-error"),re(f=(null===(i=a.multiFactorHint)||void 0===i?void 0:i.uid)||a.multiFactorUid,t,"missing-multi-factor-info"),d={mfaPendingCredential:s.credential,mfaEnrollmentId:f,phoneSignInInfo:{clientType:"CLIENT_TYPE_WEB"}},v=function(){var e=h(u().mark((function e(t,n){var i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n.phoneSignInInfo.captchaResponse!==Ft){e.next=6;break}return re((null==r?void 0:r.type)===Mi,t,"argument-error"),e.next=4,Ji(t,n,r);case 4:return i=e.sent,e.abrupt("return",Ci(t,i));case 6:return e.abrupt("return",Ci(t,n));case 7:case"end":return e.stop()}}),e)})));return function(t,n){return e.apply(this,arguments)}}(),m=zt(t,d,"mfaSmsSignIn",v,"PHONE_PROVIDER"),e.next=32,m.catch((function(e){return Promise.reject(e)}));case 32:return k=e.sent,e.abrupt("return",k.phoneResponseInfo.sessionInfo);case 34:e.next=43;break;case 36:return y={phoneNumber:a.phoneNumber,clientType:"CLIENT_TYPE_WEB"},g=function(){var e=h(u().mark((function e(t,n){var i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n.captchaResponse!==Ft){e.next=6;break}return re((null==r?void 0:r.type)===Mi,t,"argument-error"),e.next=4,Ji(t,n,r);case 4:return i=e.sent,e.abrupt("return",Rn(t,i));case 6:return e.abrupt("return",Rn(t,n));case 7:case"end":return e.stop()}}),e)})));return function(t,n){return e.apply(this,arguments)}}(),w=zt(t,y,"sendVerificationCode",g,"PHONE_PROVIDER"),e.next=41,w.catch((function(e){return Promise.reject(e)}));case 41:return b=e.sent,e.abrupt("return",b.sessionInfo);case 43:return e.prev=43,null==r||r._reset(),e.finish(43);case 46:case"end":return e.stop()}}),e,null,[[1,6],[9,,43,46]])}))),Bi.apply(this,arguments)}function Ji(e,t,n){return Yi.apply(this,arguments)}
/**
             * @license
             * Copyright 2021 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Yi(){return(Yi=h(u().mark((function e(t,n,r){var i,a,s,o,c,l,p,h,f;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return re(r.type===Mi,t,"argument-error"),e.next=3,r.verify();case 3:if(re("string"==typeof(i=e.sent),t,"argument-error"),!("phoneEnrollmentInfo"in(a=Object.assign({},n)))){e.next=15;break}return s=a.phoneEnrollmentInfo.phoneNumber,o=a.phoneEnrollmentInfo.captchaResponse,c=a.phoneEnrollmentInfo.clientType,l=a.phoneEnrollmentInfo.recaptchaVersion,Object.assign(a,{phoneEnrollmentInfo:{phoneNumber:s,recaptchaToken:i,captchaResponse:o,clientType:c,recaptchaVersion:l}}),e.abrupt("return",a);case 15:if(!("phoneSignInInfo"in a)){e.next=23;break}return p=a.phoneSignInInfo.captchaResponse,h=a.phoneSignInInfo.clientType,f=a.phoneSignInInfo.recaptchaVersion,Object.assign(a,{phoneSignInInfo:{recaptchaToken:i,captchaResponse:p,clientType:h,recaptchaVersion:f}}),e.abrupt("return",a);case 23:return Object.assign(a,{recaptchaToken:i}),e.abrupt("return",a);case 25:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Xi(e,t){return t?ct(t):(re(e._popupRedirectResolver,e,"argument-error"),e._popupRedirectResolver)}
/**
             * @license
             * Copyright 2019 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */var Qi=function(e){function t(e){var n;return f(this,t),(n=r(this,t,["custom","custom"])).params=e,n}return s(t,e),v(t,[{key:"_getIdTokenResponse",value:function(e){return _n(e,this._buildIdpRequest())}},{key:"_linkToIdToken",value:function(e,t){return _n(e,this._buildIdpRequest(t))}},{key:"_getReauthenticationResolver",value:function(e){return _n(e,this._buildIdpRequest())}},{key:"_buildIdpRequest",value:function(e){var t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}])}(Qt);function Zi(e){return ar(e.auth,new Qi(e),e.bypassAuthState)}function $i(e){var t=e.auth,n=e.user;return re(n,t,"internal-error"),function(e,t){return ir.apply(this,arguments)}(n,new Qi(e),e.bypassAuthState)}function ea(e){return ta.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function ta(){return(ta=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=t.auth,re(r=t.user,n,"internal-error"),e.abrupt("return",er(r,new Qi(t),t.bypassAuthState));case 3:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var na=function(){return v((function e(t,n,r,i){var a=arguments.length>4&&void 0!==arguments[4]&&arguments[4];f(this,e),this.auth=t,this.resolver=r,this.user=i,this.bypassAuthState=a,this.pendingPromise=null,this.eventManager=null,this.filter=Array.isArray(n)?n:[n]}),[{key:"execute",value:function(){var e=this;return new Promise(function(){var t=h(u().mark((function t(n,r){return u().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return e.pendingPromise={resolve:n,reject:r},t.prev=1,t.next=4,e.resolver._initialize(e.auth);case 4:return e.eventManager=t.sent,t.next=7,e.onExecution();case 7:e.eventManager.registerConsumer(e),t.next=13;break;case 10:t.prev=10,t.t0=t.catch(1),e.reject(t.t0);case 13:case"end":return t.stop()}}),t,null,[[1,10]])})));return function(e,n){return t.apply(this,arguments)}}())}},{key:"onAuthEvent",value:(e=h(u().mark((function e(t){var n,r,i,a,s,o,c;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=t.urlResponse,r=t.sessionId,i=t.postBody,a=t.tenantId,s=t.error,o=t.type,!s){e.next=4;break}return this.reject(s),e.abrupt("return");case 4:return c={auth:this.auth,requestUri:n,sessionId:r,tenantId:a||void 0,postBody:i||void 0,user:this.user,bypassAuthState:this.bypassAuthState},e.prev=5,e.t0=this,e.next=9,this.getIdpTask(o)(c);case 9:e.t1=e.sent,e.t0.resolve.call(e.t0,e.t1),e.next=16;break;case 13:e.prev=13,e.t2=e.catch(5),this.reject(e.t2);case 16:case"end":return e.stop()}}),e,this,[[5,13]])}))),function(t){return e.apply(this,arguments)})},{key:"onError",value:function(e){this.reject(e)}},{key:"getIdpTask",value:function(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return Zi;case"linkViaPopup":case"linkViaRedirect":return ea;case"reauthViaPopup":case"reauthViaRedirect":return $i;default:Q(this.auth,"internal-error")}}},{key:"resolve",value:function(e){ae(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.resolve(e),this.unregisterAndCleanUp()}},{key:"reject",value:function(e){ae(this.pendingPromise,"Pending promise was never set"),this.pendingPromise.reject(e),this.unregisterAndCleanUp()}},{key:"unregisterAndCleanUp",value:function(){this.eventManager&&this.eventManager.unregisterConsumer(this),this.pendingPromise=null,this.cleanUp()}}]);var e}(),ra=new ce(2e3,1e4);
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function ia(){return(ia=h(u().mark((function e(t,n,r){var i,a,s;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!y(t.app)){e.next=2;break}return e.abrupt("return",Promise.reject(Z(t,"operation-not-supported-in-this-environment")));case 2:return i=Ot(t),te(t,n,Dn),a=Xi(i,r),s=new sa(i,"signInViaPopup",n,a),e.abrupt("return",s.executeNotNull());case 7:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function aa(){return(aa=h(u().mark((function e(t,n,r){var i,a,s;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return te((i=k(t)).auth,n,Dn),a=Xi(i.auth,r),s=new sa(i.auth,"linkViaPopup",n,a,i),e.abrupt("return",s.executeNotNull());case 5:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var sa=function(e){function t(e,n,i,a,s){var o;return f(this,t),(o=r(this,t,[e,n,a,s])).provider=i,o.authWindow=null,o.pollId=null,t.currentPopupAction&&t.currentPopupAction.cancel(),t.currentPopupAction=o,o}return s(t,e),v(t,[{key:"executeNotNull",value:(i=h(u().mark((function e(){var t;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this.execute();case 2:return re(t=e.sent,this.auth,"internal-error"),e.abrupt("return",t);case 5:case"end":return e.stop()}}),e,this)}))),function(){return i.apply(this,arguments)})},{key:"onExecution",value:(n=h(u().mark((function e(){var t,n=this;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return ae(1===this.filter.length,"Popup operations only handle one event"),t=pi(),e.next=4,this.resolver._openPopup(this.auth,this.provider,this.filter[0],t);case 4:this.authWindow=e.sent,this.authWindow.associatedEvent=t,this.resolver._originValidation(this.auth).catch((function(e){n.reject(e)})),this.resolver._isIframeWebStorageSupported(this.auth,(function(e){e||n.reject(Z(n.auth,"web-storage-unsupported"))})),this.pollUserCancellation();case 9:case"end":return e.stop()}}),e,this)}))),function(){return n.apply(this,arguments)})},{key:"eventId",get:function(){var e;return(null===(e=this.authWindow)||void 0===e?void 0:e.associatedEvent)||null}},{key:"cancel",value:function(){this.reject(Z(this.auth,"cancelled-popup-request"))}},{key:"cleanUp",value:function(){this.authWindow&&this.authWindow.close(),this.pollId&&window.clearTimeout(this.pollId),this.authWindow=null,this.pollId=null,t.currentPopupAction=null}},{key:"pollUserCancellation",value:function(){var e=this,t=function(){var n,r;(null===(r=null===(n=e.authWindow)||void 0===n?void 0:n.window)||void 0===r?void 0:r.closed)?e.pollId=window.setTimeout((function(){e.pollId=null,e.reject(Z(e.auth,"popup-closed-by-user"))}),8e3):e.pollId=window.setTimeout(t,ra.get())};t()}}]);var n,i}(na);sa.currentPopupAction=null;
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
var oa=new Map,ua=function(e){function n(e,t){var i,a=arguments.length>2&&void 0!==arguments[2]&&arguments[2];return f(this,n),(i=r(this,n,[e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,a])).eventId=null,i}return s(n,e),v(n,[{key:"execute",value:(o=h(u().mark((function e(){var r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=oa.get(this.auth._key())){e.next=21;break}return e.prev=2,e.next=5,ca(this.resolver,this.auth);case 5:if(!e.sent){e.next=12;break}return e.next=9,t(n,"execute",this,3)([]);case 9:e.t0=e.sent,e.next=13;break;case 12:e.t0=null;case 13:i=e.t0,r=function(){return Promise.resolve(i)},e.next=20;break;case 17:e.prev=17,e.t1=e.catch(2),r=function(){return Promise.reject(e.t1)};case 20:oa.set(this.auth._key(),r);case 21:return this.bypassAuthState||oa.set(this.auth._key(),(function(){return Promise.resolve(null)})),e.abrupt("return",r());case 23:case"end":return e.stop()}}),e,this,[[2,17]])}))),function(){return o.apply(this,arguments)})},{key:"onAuthEvent",value:(a=h(u().mark((function e(r){var i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if("signInViaRedirect"!==r.type){e.next=4;break}return e.abrupt("return",t(n,"onAuthEvent",this,3)([r]));case 4:if("unknown"!==r.type){e.next=7;break}return this.resolve(null),e.abrupt("return");case 7:if(!r.eventId){e.next=17;break}return e.next=10,this.auth._redirectUserForId(r.eventId);case 10:if(!(i=e.sent)){e.next=16;break}return this.user=i,e.abrupt("return",t(n,"onAuthEvent",this,3)([r]));case 16:this.resolve(null);case 17:case"end":return e.stop()}}),e,this)}))),function(e){return a.apply(this,arguments)})},{key:"onExecution",value:(i=h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:case"end":return e.stop()}}),e)}))),function(){return i.apply(this,arguments)})},{key:"cleanUp",value:function(){}}]);var i,a,o}(na);function ca(e,t){return la.apply(this,arguments)}function la(){return(la=h(u().mark((function e(t,n){var r,i,a;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=va(n),i=da(t),e.next=4,i._isAvailable();case 4:if(e.sent){e.next=6;break}return e.abrupt("return",!1);case 6:return e.next=8,i._get(r);case 8:return e.t0=e.sent,a="true"===e.t0,e.next=12,i._remove(r);case 12:return e.abrupt("return",a);case 13:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function pa(e,t){return ha.apply(this,arguments)}function ha(){return(ha=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.abrupt("return",da(t)._set(va(n),"true"));case 1:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function fa(e,t){oa.set(e._key(),t)}function da(e){return ct(e._redirectPersistence)}function va(e){return ht("pendingRedirect",e.config.apiKey,e.name)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function ma(e,t,n){return function(e,t,n){return ka.apply(this,arguments)}(e,t,n)}function ka(){return(ka=h(u().mark((function e(t,n,r){var i,a;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!y(t.app)){e.next=2;break}return e.abrupt("return",Promise.reject(ee(t)));case 2:return i=Ot(t),te(t,n,Dn),e.next=6,i._initializationPromise;case 6:return a=Xi(i,r),e.next=9,pa(a,i);case 9:return e.abrupt("return",a._openRedirect(i,n,"signInViaRedirect"));case 10:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function ya(e,t,n){return function(e,t,n){return ga.apply(this,arguments)}(e,t,n)}function ga(){return(ga=h(u().mark((function e(t,n,r){var i,a,s;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return te((i=k(t)).auth,n,Dn),e.next=4,i.auth._initializationPromise;case 4:return a=Xi(i.auth,r),e.next=7,nr(!1,i,n.providerId);case 7:return e.next=9,pa(a,i.auth);case 9:return e.next=11,_a(i);case 11:return s=e.sent,e.abrupt("return",a._openRedirect(i.auth,n,"linkViaRedirect",s));case 13:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function wa(e,t){return ba.apply(this,arguments)}function ba(){return(ba=h(u().mark((function e(t,n){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Ot(t)._initializationPromise;case 2:return e.abrupt("return",Ia(t,n,!1));case 3:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Ia(e,t){return xa.apply(this,arguments)}function xa(){return xa=h(u().mark((function e(t,n){var r,i,a,s,o,c=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=c.length>2&&void 0!==c[2]&&c[2],!y(t.app)){e.next=3;break}return e.abrupt("return",Promise.reject(ee(t)));case 3:return i=Ot(t),a=Xi(i,n),s=new ua(i,a,r),e.next=8,s.execute();case 8:if(!(o=e.sent)||r){e.next=15;break}return delete o.user._redirectEventId,e.next=13,i._persistUserIfCurrent(o.user);case 13:return e.next=15,i._setRedirectUser(null,n);case 15:return e.abrupt("return",o);case 16:case"end":return e.stop()}}),e)}))),xa.apply(this,arguments)}function _a(e){return Ea.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Ea(){return(Ea=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=pi("".concat(t.uid,":::")),t._redirectEventId=n,e.next=4,t.auth._setRedirectUser(t);case 4:return e.next=6,t.auth._persistUserIfCurrent(t);case 6:return e.abrupt("return",n);case 7:case"end":return e.stop()}}),e)})))).apply(this,arguments)}var Ta=function(){return v((function e(t){f(this,e),this.auth=t,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}),[{key:"registerConsumer",value:function(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}},{key:"unregisterConsumer",value:function(e){this.consumers.delete(e)}},{key:"onEvent",value:function(e){var t=this;if(this.hasEventBeenHandled(e))return!1;var n=!1;return this.consumers.forEach((function(r){t.isEventForConsumer(e,r)&&(n=!0,t.sendToConsumer(e,r),t.saveEventToCache(e))})),this.hasHandledPotentialRedirect||!function(e){switch(e.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return Sa(e);default:return!1}}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */(e)||(this.hasHandledPotentialRedirect=!0,n||(this.queuedRedirectEvent=e,n=!0)),n}},{key:"sendToConsumer",value:function(e,t){var n;if(e.error&&!Sa(e)){var r=(null===(n=e.error.code)||void 0===n?void 0:n.split("auth/")[1])||"internal-error";t.onError(Z(this.auth,r))}else t.onAuthEvent(e)}},{key:"isEventForConsumer",value:function(e,t){var n=null===t.eventId||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}},{key:"hasEventBeenHandled",value:function(e){return Date.now()-this.lastProcessedEventTime>=6e5&&this.cachedEventUids.clear(),this.cachedEventUids.has(Ra(e))}},{key:"saveEventToCache",value:function(e){this.cachedEventUids.add(Ra(e)),this.lastProcessedEventTime=Date.now()}}])}();function Ra(e){return[e.type,e.eventId,e.sessionId,e.tenantId].filter((function(e){return e})).join("-")}function Sa(e){var t=e.type,n=e.error;return"unknown"===t&&(null==n?void 0:n.code)==="auth/".concat("no-auth-event")}function Pa(e){return Oa.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Oa(){return Oa=h(u().mark((function e(t){var n,r=arguments;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=r.length>1&&void 0!==r[1]?r[1]:{},e.abrupt("return",me(t,"GET","/v1/projects",n));case 2:case"end":return e.stop()}}),e)}))),Oa.apply(this,arguments)}var Na=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,Ca=/^https?/;function Aa(){return(Aa=h(u().mark((function e(t){var n,r,i,a,s;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(!t.config.emulator){e.next=2;break}return e.abrupt("return");case 2:return e.next=4,Pa(t);case 4:n=e.sent,r=n.authorizedDomains,i=l(r),e.prev=7,i.s();case 9:if((a=i.n()).done){e.next=20;break}if(s=a.value,e.prev=11,!La(s)){e.next=14;break}return e.abrupt("return");case 14:e.next=18;break;case 16:e.prev=16,e.t0=e.catch(11);case 18:e.next=9;break;case 20:e.next=25;break;case 22:e.prev=22,e.t1=e.catch(7),i.e(e.t1);case 25:return e.prev=25,i.f(),e.finish(25);case 28:Q(t,"unauthorized-domain");case 29:case"end":return e.stop()}}),e,null,[[7,22,25,28],[11,16]])})))).apply(this,arguments)}function La(e){var t=se(),n=new URL(t),r=n.protocol,i=n.hostname;if(e.startsWith("chrome-extension://")){var a=new URL(e);return""===a.hostname&&""===i?"chrome-extension:"===r&&e.replace("chrome-extension://","")===t.replace("chrome-extension://",""):"chrome-extension:"===r&&a.hostname===i}if(!Ca.test(r))return!1;if(Na.test(e))return i===e;var s=e.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(i)}
/**
             * @license
             * Copyright 2020 Google LLC.
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */var Ua=new ce(3e4,6e4);function Da(){var e=fi().___jsl;if(null==e?void 0:e.H)for(var t=0,n=Object.keys(e.H);t<n.length;t++){var r=n[t];if(e.H[r].r=e.H[r].r||[],e.H[r].L=e.H[r].L||[],e.H[r].r=m(e.H[r].L),e.CP)for(var i=0;i<e.CP.length;i++)e.CP[i]=null}}function Ma(e){return new Promise((function(t,n){var r,i,a;function s(){Da(),gapi.load("gapi.iframes",{callback:function(){t(gapi.iframes.getContext())},ontimeout:function(){Da(),n(Z(e,"network-request-failed"))},timeout:Ua.get()})}if(null===(i=null===(r=fi().gapi)||void 0===r?void 0:r.iframes)||void 0===i?void 0:i.Iframe)t(gapi.iframes.getContext());else{if(!(null===(a=fi().gapi)||void 0===a?void 0:a.load)){var o=Lt("iframefcb");return fi()[o]=function(){gapi.load?s():n(Z(e,"network-request-failed"))},At("".concat(Ct.gapiScript,"?onload=").concat(o)).catch((function(e){return n(e)}))}s()}})).catch((function(e){throw Va=null,e}))}var Va=null;function ja(e){return Va=Va||Ma(e)}
/**
             * @license
             * Copyright 2020 Google LLC.
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */var Fa=new ce(5e3,15e3),Wa={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},Ha=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function Ga(e){var t=e.config;re(t.authDomain,e,"auth-domain-config-required");var n=t.emulator?le(t,"emulator/auth/iframe"):"https://".concat(e.config.authDomain,"/").concat("__/auth/iframe"),r={apiKey:t.apiKey,appName:e.name,v:A},i=Ha.get(e.config.apiHost);i&&(r.eid=i);var a=e._getFrameworks();return a.length&&(r.fw=a.join(",")),"".concat(n,"?").concat(I(r).slice(1))}function za(e){return Ka.apply(this,arguments)}
/**
             * @license
             * Copyright 2020 Google LLC.
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */function Ka(){return Ka=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,ja(t);case 2:return n=e.sent,re(r=fi().gapi,t,"internal-error"),e.abrupt("return",n.open({where:document.body,url:Ga(t),messageHandlersFilter:r.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Wa,dontclear:!0},(function(e){return new Promise(function(){var n=h(u().mark((function n(r,i){var a,s,o;return u().wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return o=function(){fi().clearTimeout(s),r(e)},n.next=3,e.restyle({setHideOnLeave:!1});case 3:a=Z(t,"network-request-failed"),s=fi().setTimeout((function(){i(a)}),Fa.get()),e.ping(o).then(o,(function(){i(a)}));case 6:case"end":return n.stop()}}),n)})));return function(e,t){return n.apply(this,arguments)}}())})));case 6:case"end":return e.stop()}}),e)}))),Ka.apply(this,arguments)}var qa={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},Ba=function(){return v((function e(t){f(this,e),this.window=t,this.associatedEvent=null}),[{key:"close",value:function(){if(this.window)try{this.window.close()}catch(e){}}}])}();function Ja(e,t,n){var r=arguments.length>3&&void 0!==arguments[3]?arguments[3]:500,i=arguments.length>4&&void 0!==arguments[4]?arguments[4]:600,a=Math.max((window.screen.availHeight-i)/2,0).toString(),s=Math.max((window.screen.availWidth-r)/2,0).toString(),o="",u=Object.assign(Object.assign({},qa),{width:r.toString(),height:i.toString(),top:a,left:s}),l=T().toLowerCase();n&&(o=kt(l)?"_blank":n),vt(l)&&(t=t||"http://localhost",u.scrollbars="yes");var p=Object.entries(u).reduce((function(e,t){var n=c(t,2),r=n[0],i=n[1];return"".concat(e).concat(r,"=").concat(i,",")}),"");if(function(){var e;return It(arguments.length>0&&void 0!==arguments[0]?arguments[0]:T())&&!!(null===(e=window.navigator)||void 0===e?void 0:e.standalone)}(l)&&"_self"!==o)return function(e,t){var n=document.createElement("a");n.href=e,n.target=t;var r=document.createEvent("MouseEvent");r.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),n.dispatchEvent(r)}
/**
             * @license
             * Copyright 2021 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */(t||"",o),new Ba(null);var h=window.open(t||"",o,p);re(h,e,"popup-blocked");try{h.focus()}catch(f){}return new Ba(h)}var Ya=encodeURIComponent("fac");function Xa(e,t,n,r,i,a){return Qa.apply(this,arguments)}function Qa(){return(Qa=h(u().mark((function e(t,n,r,i,a,s){var o,l,p,h,f,d,v,m,k,y,g,w,b;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(re(t.config.authDomain,t,"auth-domain-config-required"),re(t.config.apiKey,t,"invalid-api-key"),o={apiKey:t.config.apiKey,appName:t.name,authType:r,redirectUrl:i,v:A,eventId:a},n instanceof Dn)for(n.setDefaultLanguage(t.languageCode),o.providerId=n.providerId||"",C(n.getCustomParameters())||(o.customParameters=JSON.stringify(n.getCustomParameters())),l=0,p=Object.entries({});l<p.length;l++)h=c(p[l],2),f=h[0],d=h[1],o[f]=d;for(n instanceof Mn&&(v=n.getScopes().filter((function(e){return""!==e}))).length>0&&(o.scopes=v.join(",")),t.tenantId&&(o.tid=t.tenantId),m=o,k=0,y=Object.keys(m);k<y.length;k++)g=y[k],void 0===m[g]&&delete m[g];return e.next=10,t._getAppCheckToken();case 10:return w=e.sent,b=w?"#".concat(Ya,"=").concat(encodeURIComponent(w)):"",e.abrupt("return","".concat(Za(t),"?").concat(I(m).slice(1)).concat(b));case 13:case"end":return e.stop()}}),e)})))).apply(this,arguments)}function Za(e){var t=e.config;return t.emulator?le(t,"emulator/auth/handler"):"https://".concat(t.authDomain,"/").concat("__/auth/handler")}
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */var $a="webStorageSupport",es=function(){return v((function e(){f(this,e),this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=ui,this._completeRedirectFn=Ia,this._overrideRedirectResult=fa}),[{key:"_openPopup",value:(n=h(u().mark((function e(t,n,r,i){var a,s;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return ae(null===(a=this.eventManagers[t._key()])||void 0===a?void 0:a.manager,"_initialize() not called before _openPopup()"),e.next=3,Xa(t,n,r,se(),i);case 3:return s=e.sent,e.abrupt("return",Ja(t,s,pi()));case 5:case"end":return e.stop()}}),e,this)}))),function(e,t,r,i){return n.apply(this,arguments)})},{key:"_openRedirect",value:(t=h(u().mark((function e(t,n,r,i){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,this._originValidation(t);case 2:return e.next=4,Xa(t,n,r,se(),i);case 4:return di(e.sent),e.abrupt("return",new Promise((function(){})));case 7:case"end":return e.stop()}}),e,this)}))),function(e,n,r,i){return t.apply(this,arguments)})},{key:"_initialize",value:function(e){var t=this,n=e._key();if(this.eventManagers[n]){var r=this.eventManagers[n],i=r.manager,a=r.promise;return i?Promise.resolve(i):(ae(a,"If manager is not set, promise should be"),a)}var s=this.initAndGetManager(e);return this.eventManagers[n]={promise:s},s.catch((function(){delete t.eventManagers[n]})),s}},{key:"initAndGetManager",value:(e=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,za(t);case 2:return n=e.sent,r=new Ta(t),n.register("authEvent",(function(e){return re(null==e?void 0:e.authEvent,t,"invalid-auth-event"),{status:r.onEvent(e.authEvent)?"ACK":"ERROR"}}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[t._key()]={manager:r},this.iframes[t._key()]=n,e.abrupt("return",r);case 8:case"end":return e.stop()}}),e,this)}))),function(t){return e.apply(this,arguments)})},{key:"_isIframeWebStorageSupported",value:function(e,t){this.iframes[e._key()].send($a,{type:$a},(function(n){var r,i=null===(r=null==n?void 0:n[0])||void 0===r?void 0:r[$a];void 0!==i&&t(!!i),Q(e,"internal-error")}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}},{key:"_originValidation",value:function(e){var t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=function(e){return Aa.apply(this,arguments)}(e)),this.originValidationPromises[t]}},{key:"_shouldInitProactively",get:function(){return xt()||mt()||It()}}]);var e,t,n}(),ts=es,ns="@firebase/auth",rs="1.10.0",is=function(){return v((function e(t){f(this,e),this.auth=t,this.internalListeners=new Map}),[{key:"getUid",value:function(){var e;return this.assertAuthConfigured(),(null===(e=this.auth.currentUser)||void 0===e?void 0:e.uid)||null}},{key:"getToken",value:(e=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return this.assertAuthConfigured(),e.next=3,this.auth._initializationPromise;case 3:if(this.auth.currentUser){e.next=5;break}return e.abrupt("return",null);case 5:return e.next=7,this.auth.currentUser.getIdToken(t);case 7:return n=e.sent,e.abrupt("return",{accessToken:n});case 9:case"end":return e.stop()}}),e,this)}))),function(t){return e.apply(this,arguments)})},{key:"addAuthTokenListener",value:function(e){if(this.assertAuthConfigured(),!this.internalListeners.has(e)){var t=this.auth.onIdTokenChanged((function(t){e((null==t?void 0:t.stsTokenManager.accessToken)||null)}));this.internalListeners.set(e,t),this.updateProactiveRefresh()}}},{key:"removeAuthTokenListener",value:function(e){this.assertAuthConfigured();var t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}},{key:"assertAuthConfigured",value:function(){re(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}},{key:"updateProactiveRefresh",value:function(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}]);var e}();
/**
             * @license
             * Copyright 2021 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
var as,ss=p("authIdTokenMaxAge")||300,os=null;function us(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:a(),t=o(e,"auth");if(t.isInitialized())return t.getImmediate();var n,r=function(e,t){var n=o(e,"auth");if(n.isInitialized()){var r=n.getImmediate(),i=n.getOptions();if(w(i,null!=t?t:{}))return r;Q(r,"already-initialized")}return n.initialize({options:t})}(e,{popupRedirectResolver:ts,persistence:[Ni,si,ui]}),i=p("authTokenSyncURL");if(i&&"boolean"==typeof isSecureContext&&isSecureContext){var s=new URL(i,location.origin);if(location.origin===s.origin){var c=(n=s.toString(),function(){var e=h(u().mark((function e(t){var r,i,a;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.t0=t,!e.t0){e.next=5;break}return e.next=4,t.getIdTokenResult();case 4:e.t0=e.sent;case 5:if(r=e.t0,!((i=r&&((new Date).getTime()-Date.parse(r.issuedAtTime))/1e3)&&i>ss)){e.next=9;break}return e.abrupt("return");case 9:if(a=null==r?void 0:r.token,os!==a){e.next=12;break}return e.abrupt("return");case 12:return os=a,e.next=15,fetch(n,{method:a?"POST":"DELETE",headers:a?{Authorization:"Bearer ".concat(a)}:{}});case 15:case"end":return e.stop()}}),e)})));return function(t){return e.apply(this,arguments)}}());!function(e,t,n){k(e).beforeAuthStateChanged(t,n)}(r,c,(function(){return c(r.currentUser)})),function(e,t,n,r){k(e).onIdTokenChanged(t,n,r)}(r,(function(e){return c(e)}))}}var l=d("auth");return l&&Jt(r,"http://".concat(l)),r}Ct={loadJS:function(e){return new Promise((function(t,n){var r,i,a=document.createElement("script");a.setAttribute("src",e),a.onload=t,a.onerror=function(e){var t=Z("internal-error");t.customData=e,n(t)},a.type="text/javascript",a.charset="UTF-8",(null!==(i=null===(r=document.getElementsByTagName("head"))||void 0===r?void 0:r[0])&&void 0!==i?i:document).appendChild(a)}))},gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="},as="Browser",V(new j("auth",(function(e,t){var n=t.options,r=e.getProvider("app").getImmediate(),i=e.getProvider("heartbeat"),a=e.getProvider("app-check-internal"),s=r.options,o=s.apiKey,u=s.authDomain;re(o&&!o.includes(":"),"invalid-api-key",{appName:r.name});var c={apiKey:o,authDomain:u,clientPlatform:as,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:_t(as)},l=new Pt(r,i,a,c);return function(e,t){var n=(null==t?void 0:t.persistence)||[],r=(Array.isArray(n)?n:[n]).map(ct);(null==t?void 0:t.errorMap)&&e._updateErrorMap(t.errorMap),e._initializeWithPersistence(r,null==t?void 0:t.popupRedirectResolver)}(l,n),l}),"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((function(e,t,n){e.getProvider("auth-internal").initialize()}))),V(new j("auth-internal",(function(e){return function(e){return new is(e)}(Ot(e.getProvider("auth").getImmediate()))}),"PRIVATE").setInstantiationMode("EXPLICIT")),F(ns,rs,
/**
             * @license
             * Copyright 2020 Google LLC
             *
             * Licensed under the Apache License, Version 2.0 (the "License");
             * you may not use this file except in compliance with the License.
             * You may obtain a copy of the License at
             *
             *   http://www.apache.org/licenses/LICENSE-2.0
             *
             * Unless required by applicable law or agreed to in writing, software
             * distributed under the License is distributed on an "AS IS" BASIS,
             * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
             * See the License for the specific language governing permissions and
             * limitations under the License.
             */
function(e){switch(e){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}(as)),F(ns,rs,"esm2017");var cs=function(e){function t(){var e;f(this,t),(e=r(this,t)).lastConfirmationResult=new Map;var n=us();return n.onAuthStateChanged((function(t){return e.handleAuthStateChange(t)})),n.onIdTokenChanged((function(t){e.handleIdTokenChange(t)})),e}return s(t,e),v(t,[{key:"applyActionCode",value:(me=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=us(),e.abrupt("return",Ir(n,t.oobCode));case 2:case"end":return e.stop()}}),e)}))),function(e){return me.apply(this,arguments)})},{key:"createUserWithEmailAndPassword",value:(ve=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=us(),e.next=3,_r(n,t.email,t.password);case 3:return r=e.sent,e.abrupt("return",this.createSignInResult(r,null));case 5:case"end":return e.stop()}}),e,this)}))),function(e){return ve.apply(this,arguments)})},{key:"confirmPasswordReset",value:(de=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=us(),e.abrupt("return",wr(n,t.oobCode,t.newPassword));case 2:case"end":return e.stop()}}),e)}))),function(e){return de.apply(this,arguments)})},{key:"confirmVerificationCode",value:(fe=h(u().mark((function e(n){var r,i,a,s;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=n.verificationCode,i=n.verificationId,a=this.lastConfirmationResult.get(i)){e.next=4;break}throw new Error(t.ERROR_CONFIRMATION_RESULT_MISSING);case 4:return e.next=6,a.confirm(r);case 6:return s=e.sent,e.abrupt("return",this.createSignInResult(s,null));case 8:case"end":return e.stop()}}),e,this)}))),function(e){return fe.apply(this,arguments)})},{key:"deleteUser",value:(he=h(u().mark((function e(){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=us(),r=n.currentUser){e.next=4;break}throw new Error(t.ERROR_NO_USER_SIGNED_IN);case 4:return e.abrupt("return",ei(r));case 5:case"end":return e.stop()}}),e)}))),function(){return he.apply(this,arguments)})},{key:"fetchSignInMethodsForEmail",value:(pe=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=us(),e.next=3,Ar(n,t.email);case 3:return r=e.sent,e.abrupt("return",{signInMethods:r});case 5:case"end":return e.stop()}}),e)}))),function(e){return pe.apply(this,arguments)})},{key:"getPendingAuthResult",value:(le=h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.throwNotAvailableError();case 1:case"end":return e.stop()}}),e,this)}))),function(){return le.apply(this,arguments)})},{key:"getCurrentUser",value:(ce=h(u().mark((function e(){var t,n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=us(),n=this.createUserResult(t.currentUser),r={user:n},e.abrupt("return",r);case 4:case"end":return e.stop()}}),e,this)}))),function(){return ce.apply(this,arguments)})},{key:"getIdToken",value:(ue=h(u().mark((function e(n){var r,i,a;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((r=us()).currentUser){e.next=3;break}throw new Error(t.ERROR_NO_USER_SIGNED_IN);case 3:return e.next=5,r.currentUser.getIdToken(null==n?void 0:n.forceRefresh);case 5:return i=e.sent,a={token:i||""},e.abrupt("return",a);case 8:case"end":return e.stop()}}),e)}))),function(e){return ue.apply(this,arguments)})},{key:"getRedirectResult",value:(oe=h(u().mark((function e(){var t,n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=us(),e.next=3,wa(t);case 3:return n=e.sent,r=n?Vn.credentialFromResult(n):null,e.abrupt("return",this.createSignInResult(n,r));case 6:case"end":return e.stop()}}),e,this)}))),function(){return oe.apply(this,arguments)})},{key:"getTenantId",value:(se=h(u().mark((function e(){var t;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=us(),e.abrupt("return",{tenantId:t.tenantId});case 2:case"end":return e.stop()}}),e)}))),function(){return se.apply(this,arguments)})},{key:"isSignInWithEmailLink",value:(ae=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return us(),e.abrupt("return",{isSignInWithEmailLink:(n=t.emailLink,r=void 0,r=Ln.parseLink(n),"EMAIL_SIGNIN"===(null==r?void 0:r.operation))});case 2:case"end":return e.stop()}var n,r}),e)}))),function(e){return ae.apply(this,arguments)})},{key:"linkWithApple",value:(ie=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new Vn(G.APPLE),this.applySignInOptions(t||{},n),e.next=4,this.linkCurrentUserWithPopupOrRedirect(n,null==t?void 0:t.mode);case 4:return r=e.sent,i=Vn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return ie.apply(this,arguments)})},{key:"linkWithEmailAndPassword",value:(re=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=Un.credential(t.email,t.password),e.next=3,this.linkCurrentUserWithCredential(n);case 3:return r=e.sent,e.abrupt("return",this.createSignInResult(r,n));case 5:case"end":return e.stop()}}),e,this)}))),function(e){return re.apply(this,arguments)})},{key:"linkWithEmailLink",value:(ne=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=Un.credentialWithLink(t.email,t.emailLink),e.next=3,this.linkCurrentUserWithCredential(n);case 3:return r=e.sent,e.abrupt("return",this.createSignInResult(r,n));case 5:case"end":return e.stop()}}),e,this)}))),function(e){return ne.apply(this,arguments)})},{key:"linkWithFacebook",value:(te=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new jn,this.applySignInOptions(t||{},n),e.next=4,this.linkCurrentUserWithPopupOrRedirect(n,null==t?void 0:t.mode);case 4:return r=e.sent,i=jn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return te.apply(this,arguments)})},{key:"linkWithGameCenter",value:($=h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.throwNotAvailableError();case 1:case"end":return e.stop()}}),e,this)}))),function(){return $.apply(this,arguments)})},{key:"linkWithGithub",value:(Z=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new Wn,this.applySignInOptions(t||{},n),e.next=4,this.linkCurrentUserWithPopupOrRedirect(n,null==t?void 0:t.mode);case 4:return r=e.sent,i=Wn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return Z.apply(this,arguments)})},{key:"linkWithGoogle",value:(Q=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new Fn,this.applySignInOptions(t||{},n),e.next=4,this.linkCurrentUserWithPopupOrRedirect(n,null==t?void 0:t.mode);case 4:return r=e.sent,i=Fn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return Q.apply(this,arguments)})},{key:"linkWithMicrosoft",value:(X=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new Vn(G.MICROSOFT),this.applySignInOptions(t||{},n),e.next=4,this.linkCurrentUserWithPopupOrRedirect(n,null==t?void 0:t.mode);case 4:return r=e.sent,i=Vn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return X.apply(this,arguments)})},{key:"linkWithOpenIdConnect",value:(Y=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new Vn(t.providerId),this.applySignInOptions(t,n),e.next=4,this.linkCurrentUserWithPopupOrRedirect(n,t.mode);case 4:return r=e.sent,i=Vn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return Y.apply(this,arguments)})},{key:"linkWithPhoneNumber",value:(J=h(u().mark((function e(n){var r,i,a,s,o,c;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=us(),i=r.currentUser){e.next=4;break}throw new Error(t.ERROR_NO_USER_SIGNED_IN);case 4:if(n.phoneNumber){e.next=6;break}throw new Error(t.ERROR_PHONE_NUMBER_MISSING);case 6:if(n.recaptchaVerifier&&n.recaptchaVerifier instanceof ji){e.next=8;break}throw new Error(t.ERROR_RECAPTCHA_VERIFIER_MISSING);case 8:return e.prev=8,e.next=11,zi(i,n.phoneNumber,n.recaptchaVerifier);case 11:a=e.sent,s=a.verificationId,this.lastConfirmationResult.set(s,a),o={verificationId:s},this.notifyListeners(t.PHONE_CODE_SENT_EVENT,o),e.next=22;break;case 18:e.prev=18,e.t0=e.catch(8),c={message:this.getErrorMessage(e.t0)},this.notifyListeners(t.PHONE_VERIFICATION_FAILED_EVENT,c);case 22:case"end":return e.stop()}}),e,this,[[8,18]])}))),function(e){return J.apply(this,arguments)})},{key:"linkWithPlayGames",value:(B=h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.throwNotAvailableError();case 1:case"end":return e.stop()}}),e,this)}))),function(){return B.apply(this,arguments)})},{key:"linkWithTwitter",value:(q=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new Hn,this.applySignInOptions(t||{},n),e.next=4,this.linkCurrentUserWithPopupOrRedirect(n,null==t?void 0:t.mode);case 4:return r=e.sent,i=Hn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return q.apply(this,arguments)})},{key:"linkWithYahoo",value:(K=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new Vn(G.YAHOO),this.applySignInOptions(t||{},n),e.next=4,this.linkCurrentUserWithPopupOrRedirect(n,null==t?void 0:t.mode);case 4:return r=e.sent,i=Vn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return K.apply(this,arguments)})},{key:"reload",value:(H=h(u().mark((function e(){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n=us(),r=n.currentUser){e.next=4;break}throw new Error(t.ERROR_NO_USER_SIGNED_IN);case 4:return e.abrupt("return",Qe(r));case 5:case"end":return e.stop()}}),e)}))),function(){return H.apply(this,arguments)})},{key:"revokeAccessToken",value:(W=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=us(),e.abrupt("return",$r(n,t.token));case 2:case"end":return e.stop()}}),e)}))),function(e){return W.apply(this,arguments)})},{key:"sendEmailVerification",value:(F=h(u().mark((function e(n){var r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=us(),i=r.currentUser){e.next=4;break}throw new Error(t.ERROR_NO_USER_SIGNED_IN);case 4:return e.abrupt("return",Ur(i,null==n?void 0:n.actionCodeSettings));case 5:case"end":return e.stop()}}),e)}))),function(e){return F.apply(this,arguments)})},{key:"sendPasswordResetEmail",value:(j=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=us(),e.abrupt("return",yr(n,t.email,t.actionCodeSettings));case 2:case"end":return e.stop()}}),e)}))),function(e){return j.apply(this,arguments)})},{key:"sendSignInLinkToEmail",value:(V=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=us(),e.abrupt("return",Rr(n,t.email,t.actionCodeSettings));case 2:case"end":return e.stop()}}),e)}))),function(e){return V.apply(this,arguments)})},{key:"setLanguageCode",value:(M=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:us().languageCode=t.languageCode;case 2:case"end":return e.stop()}}),e)}))),function(e){return M.apply(this,arguments)})},{key:"setPersistence",value:(D=h(u().mark((function e(t){var n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n=us(),e.t0=t.persistence,e.next=e.t0===z.BrowserLocal?4:e.t0===z.BrowserSession?7:e.t0===z.IndexedDbLocal?10:e.t0===z.InMemory?13:16;break;case 4:return e.next=6,Zr(n,si);case 6:case 9:case 12:case 15:return e.abrupt("break",16);case 7:return e.next=9,Zr(n,ui);case 10:return e.next=12,Zr(n,Ni);case 13:return e.next=15,Zr(n,pt);case 16:case"end":return e.stop()}}),e)}))),function(e){return D.apply(this,arguments)})},{key:"setTenantId",value:(U=h(u().mark((function e(t){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:us().tenantId=t.tenantId;case 2:case"end":return e.stop()}}),e)}))),function(e){return U.apply(this,arguments)})},{key:"signInAnonymously",value:(L=h(u().mark((function e(){var t,n;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=us(),e.next=3,Bn(t);case 3:return n=e.sent,e.abrupt("return",this.createSignInResult(n,null));case 5:case"end":return e.stop()}}),e,this)}))),function(){return L.apply(this,arguments)})},{key:"signInWithApple",value:(A=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new Vn(G.APPLE),this.applySignInOptions(t||{},n),e.next=4,this.signInWithPopupOrRedirect(n,null==t?void 0:t.mode);case 4:return r=e.sent,i=Vn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return A.apply(this,arguments)})},{key:"signInWithCustomToken",value:(C=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=us(),e.next=3,fr(n,t.token);case 3:return r=e.sent,e.abrupt("return",this.createSignInResult(r,null));case 5:case"end":return e.stop()}}),e,this)}))),function(e){return C.apply(this,arguments)})},{key:"signInWithEmailAndPassword",value:(N=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=us(),e.next=3,Tr(n,t.email,t.password);case 3:return r=e.sent,e.abrupt("return",this.createSignInResult(r,null));case 5:case"end":return e.stop()}}),e,this)}))),function(e){return N.apply(this,arguments)})},{key:"signInWithEmailLink",value:(O=h(u().mark((function e(t){var n,r;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=us(),e.next=3,Pr(n,t.email,t.emailLink);case 3:return r=e.sent,e.abrupt("return",this.createSignInResult(r,null));case 5:case"end":return e.stop()}}),e,this)}))),function(e){return O.apply(this,arguments)})},{key:"signInWithFacebook",value:(P=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new jn,this.applySignInOptions(t||{},n),e.next=4,this.signInWithPopupOrRedirect(n,null==t?void 0:t.mode);case 4:return r=e.sent,i=jn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return P.apply(this,arguments)})},{key:"signInWithGithub",value:(S=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new Wn,this.applySignInOptions(t||{},n),e.next=4,this.signInWithPopupOrRedirect(n,null==t?void 0:t.mode);case 4:return r=e.sent,i=Wn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return S.apply(this,arguments)})},{key:"signInWithGoogle",value:(R=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new Fn,this.applySignInOptions(t||{},n),e.next=4,this.signInWithPopupOrRedirect(n,null==t?void 0:t.mode);case 4:return r=e.sent,i=Fn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return R.apply(this,arguments)})},{key:"signInWithMicrosoft",value:(T=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new Vn(G.MICROSOFT),this.applySignInOptions(t||{},n),e.next=4,this.signInWithPopupOrRedirect(n,null==t?void 0:t.mode);case 4:return r=e.sent,i=Vn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return T.apply(this,arguments)})},{key:"signInWithOpenIdConnect",value:(E=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new Vn(t.providerId),this.applySignInOptions(t,n),e.next=4,this.signInWithPopupOrRedirect(n,t.mode);case 4:return r=e.sent,i=Vn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return E.apply(this,arguments)})},{key:"signInWithPhoneNumber",value:(_=h(u().mark((function e(n){var r,i,a,s,o;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n.phoneNumber){e.next=2;break}throw new Error(t.ERROR_PHONE_NUMBER_MISSING);case 2:if(n.recaptchaVerifier&&n.recaptchaVerifier instanceof ji){e.next=4;break}throw new Error(t.ERROR_RECAPTCHA_VERIFIER_MISSING);case 4:return r=us(),e.prev=5,e.next=8,Hi(r,n.phoneNumber,n.recaptchaVerifier);case 8:i=e.sent,a=i.verificationId,this.lastConfirmationResult.set(a,i),s={verificationId:a},this.notifyListeners(t.PHONE_CODE_SENT_EVENT,s),e.next=19;break;case 15:e.prev=15,e.t0=e.catch(5),o={message:this.getErrorMessage(e.t0)},this.notifyListeners(t.PHONE_VERIFICATION_FAILED_EVENT,o);case 19:case"end":return e.stop()}}),e,this,[[5,15]])}))),function(e){return _.apply(this,arguments)})},{key:"signInWithPlayGames",value:(x=h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.throwNotAvailableError();case 1:case"end":return e.stop()}}),e,this)}))),function(){return x.apply(this,arguments)})},{key:"signInWithGameCenter",value:(I=h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:this.throwNotAvailableError();case 1:case"end":return e.stop()}}),e,this)}))),function(){return I.apply(this,arguments)})},{key:"signInWithTwitter",value:(b=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new Hn,this.applySignInOptions(t||{},n),e.next=4,this.signInWithPopupOrRedirect(n,null==t?void 0:t.mode);case 4:return r=e.sent,i=Hn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return b.apply(this,arguments)})},{key:"signInWithYahoo",value:(w=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return n=new Vn(G.YAHOO),this.applySignInOptions(t||{},n),e.next=4,this.signInWithPopupOrRedirect(n,null==t?void 0:t.mode);case 4:return r=e.sent,i=Vn.credentialFromResult(r),e.abrupt("return",this.createSignInResult(r,i));case 7:case"end":return e.stop()}}),e,this)}))),function(e){return w.apply(this,arguments)})},{key:"signOut",value:(g=h(u().mark((function e(){var t;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return t=us(),e.next=3,t.signOut();case 3:case"end":return e.stop()}}),e)}))),function(){return g.apply(this,arguments)})},{key:"unlink",value:(m=h(u().mark((function e(n){var r,i,a,s;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if((r=us()).currentUser){e.next=3;break}throw new Error(t.ERROR_NO_USER_SIGNED_IN);case 3:return e.next=5,Zn(r.currentUser,n.providerId);case 5:return i=e.sent,a=this.createUserResult(i),s={user:a},e.abrupt("return",s);case 9:case"end":return e.stop()}}),e,this)}))),function(e){return m.apply(this,arguments)})},{key:"updateEmail",value:(d=h(u().mark((function e(n){var r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=us(),i=r.currentUser){e.next=4;break}throw new Error(t.ERROR_NO_USER_SIGNED_IN);case 4:return e.abrupt("return",(a=i,s=n.newEmail,o=void 0,o=k(a),y(o.auth.app)?Promise.reject(ee(o.auth)):Gr(o,s,null)));case 5:case"end":return e.stop()}var a,s,o}),e)}))),function(e){return d.apply(this,arguments)})},{key:"updatePassword",value:(p=h(u().mark((function e(n){var r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=us(),i=r.currentUser){e.next=4;break}throw new Error(t.ERROR_NO_USER_SIGNED_IN);case 4:return e.abrupt("return",(a=i,s=n.newPassword,Gr(k(a),null,s)));case 5:case"end":return e.stop()}var a,s}),e)}))),function(e){return p.apply(this,arguments)})},{key:"updateProfile",value:(c=h(u().mark((function e(n){var r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=us(),i=r.currentUser){e.next=4;break}throw new Error(t.ERROR_NO_USER_SIGNED_IN);case 4:return e.abrupt("return",Wr(i,{displayName:n.displayName,photoURL:n.photoUrl}));case 5:case"end":return e.stop()}}),e)}))),function(e){return c.apply(this,arguments)})},{key:"useAppLanguage",value:(o=h(u().mark((function e(){return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:us().useDeviceLanguage();case 2:case"end":return e.stop()}}),e)}))),function(){return o.apply(this,arguments)})},{key:"useEmulator",value:(a=h(u().mark((function e(t){var n,r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:n=us(),r=t.port||9099,i=t.scheme||"http",t.host.includes("://")?Jt(n,"".concat(t.host,":").concat(r)):Jt(n,"".concat(i,"://").concat(t.host,":").concat(r));case 4:case"end":return e.stop()}}),e)}))),function(e){return a.apply(this,arguments)})},{key:"verifyBeforeUpdateEmail",value:(i=h(u().mark((function e(n){var r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(r=us(),i=r.currentUser){e.next=4;break}throw new Error(t.ERROR_NO_USER_SIGNED_IN);case 4:return e.abrupt("return",Mr(i,null==n?void 0:n.newEmail,null==n?void 0:n.actionCodeSettings));case 5:case"end":return e.stop()}}),e)}))),function(e){return i.apply(this,arguments)})},{key:"handleAuthStateChange",value:function(e){var n={user:this.createUserResult(e)};this.notifyListeners(t.AUTH_STATE_CHANGE_EVENT,n,!0)}},{key:"handleIdTokenChange",value:(n=h(u().mark((function e(n){var r,i;return u().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(n){e.next=2;break}return e.abrupt("return");case 2:return e.next=4,n.getIdToken(!1);case 4:r=e.sent,i={token:r},this.notifyListeners(t.ID_TOKEN_CHANGE_EVENT,i,!0);case 7:case"end":return e.stop()}}),e,this)}))),function(e){return n.apply(this,arguments)})},{key:"applySignInOptions",value:function(e,t){if(e.customParameters){var n={};e.customParameters.map((function(e){n[e.key]=e.value})),t.setCustomParameters(n)}if(e.scopes){var r,i=l(e.scopes);try{for(i.s();!(r=i.n()).done;){var a=r.value;t.addScope(a)}}catch(s){i.e(s)}finally{i.f()}}}},{key:"signInWithPopupOrRedirect",value:function(e,t){var n=us();return"redirect"===t?ma(n,e):function(e,t,n){return ia.apply(this,arguments)}(n,e)}},{key:"linkCurrentUserWithPopupOrRedirect",value:function(e,n){var r=us();if(!r.currentUser)throw new Error(t.ERROR_NO_USER_SIGNED_IN);return"redirect"===n?ya(r.currentUser,e):function(e,t,n){return aa.apply(this,arguments)}(r.currentUser,e)}},{key:"linkCurrentUserWithCredential",value:function(e){var n=us();if(!n.currentUser)throw new Error(t.ERROR_NO_USER_SIGNED_IN);return cr(n.currentUser,e)}},{key:"createSignInResult",value:function(e,t){return{user:this.createUserResult((null==e?void 0:e.user)||null),credential:this.createCredentialResult(t),additionalUserInfo:this.createAdditionalUserInfoResult(e)}}},{key:"createCredentialResult",value:function(e){if(!e)return null;var t={providerId:e.providerId};return e instanceof Tn&&(t.accessToken=e.accessToken,t.idToken=e.idToken,t.secret=e.secret),t}},{key:"createUserResult",value:function(e){return e?{displayName:e.displayName,email:e.email,emailVerified:e.emailVerified,isAnonymous:e.isAnonymous,metadata:this.createUserMetadataResult(e.metadata),phoneNumber:e.phoneNumber,photoUrl:e.photoURL,providerData:this.createUserProviderDataResult(e.providerData),providerId:e.providerId,tenantId:e.tenantId,uid:e.uid}:null}},{key:"createUserMetadataResult",value:function(e){var t={};return e.creationTime&&(t.creationTime=Date.parse(e.creationTime)),e.lastSignInTime&&(t.lastSignInTime=Date.parse(e.lastSignInTime)),t}},{key:"createUserProviderDataResult",value:function(e){return e.map((function(e){return{displayName:e.displayName,email:e.email,phoneNumber:e.phoneNumber,photoUrl:e.photoURL,providerId:e.providerId,uid:e.uid}}))}},{key:"createAdditionalUserInfoResult",value:function(e){if(!e)return null;var t=Qr(e);if(!t)return null;var n=t.isNewUser,r=t.profile,i=t.providerId,a=t.username,s={isNewUser:n};return null!==i&&(s.providerId=i),null!==r&&(s.profile=r),null!=a&&(s.username=a),s}},{key:"getErrorMessage",value:function(e){return e instanceof Object&&"message"in e&&"string"==typeof e.message?e.message:JSON.stringify(e)}},{key:"throwNotAvailableError",value:function(){throw new Error("Not available on web.")}}]);var n,i,a,o,c,p,d,m,g,w,b,I,x,_,E,T,R,S,P,O,N,C,A,L,U,D,M,V,j,F,W,H,K,q,B,J,Y,X,Q,Z,$,te,ne,re,ie,ae,se,oe,ue,ce,le,pe,he,fe,de,ve,me}(H);n("FirebaseAuthenticationWeb",cs),cs.AUTH_STATE_CHANGE_EVENT="authStateChange",cs.ID_TOKEN_CHANGE_EVENT="idTokenChange",cs.PHONE_CODE_SENT_EVENT="phoneCodeSent",cs.PHONE_VERIFICATION_FAILED_EVENT="phoneVerificationFailed",cs.ERROR_NO_USER_SIGNED_IN="No user is signed in.",cs.ERROR_PHONE_NUMBER_MISSING="phoneNumber must be provided.",cs.ERROR_RECAPTCHA_VERIFIER_MISSING="recaptchaVerifier must be provided and must be an instance of RecaptchaVerifier.",cs.ERROR_CONFIRMATION_RESULT_MISSING="No confirmation result with this verification id was found."}}}))}();
