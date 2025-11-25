var gm = y((_0x532b54, _0x4f2358) => {
    _0x4f2358.exports = {
      'name': 'gaxios',
      'version': "7.1.3",
      'description': "A simple common HTTP client specifically for Google APIs and services.",
      'main': "build/cjs/src/index.js",
      'types': "build/cjs/src/index.d.ts",
      'files': ["build/"],
      'exports': {
        '.': {
          'import': {
            'types': "./build/esm/src/index.d.ts",
            'default': "./build/esm/src/index.js"
          },
          'require': {
            'types': "./build/cjs/src/index.d.ts",
            'default': './build/cjs/src/index.js'
          }
        }
      },
      'scripts': {
        'lint': "gts check --no-inline-config",
        'test': "c8 mocha build/esm/test",
        'presystem-test': "npm run compile",
        'system-test': "mocha build/esm/system-test --timeout 80000",
        'compile': "tsc -b ./tsconfig.json ./tsconfig.cjs.json && node utils/enable-esm.mjs",
        'fix': "gts fix",
        'prepare': "npm run compile",
        'pretest': "npm run compile",
        'webpack': "webpack",
        'prebrowser-test': "npm run compile",
        'browser-test': "node build/browser-test/browser-test-runner.js",
        'docs': "jsdoc -c .jsdoc.js",
        'docs-test': "linkinator docs",
        'predocs-test': "npm run docs",
        'samples-test': "cd samples/ && npm link ../ && npm test && cd ../",
        'prelint': "cd samples; npm link ../; npm install",
        'clean': "gts clean"
      },
      'repository': {
        'type': "git",
        'directory': 'packages/gaxios',
        'url': "https://github.com/googleapis/google-cloud-node-core.git"
      },
      'keywords': ["google"],
      'engines': {
        'node': ">=18"
      },
      'author': "Google, LLC",
      'license': "Apache-2.0",
      'devDependencies': {
        '@babel/plugin-proposal-private-methods': "^7.18.6",
        '@types/cors': '^2.8.6',
        '@types/express': '^5.0.0',
        '@types/extend': "^3.0.1",
        '@types/mocha': "^10.0.10",
        '@types/multiparty': '4.2.1',
        '@types/mv': "^2.1.0",
        '@types/ncp': "^2.0.1",
        '@types/node': "^22.0.0",
        '@types/sinon': '^17.0.0',
        '@types/tmp': "0.2.6",
        'assert': "^2.0.0",
        'browserify': "^17.0.0",
        'c8': "^10.0.0",
        'cors': "^2.8.5",
        'express': "^5.0.0",
        'gts': "^6.0.0",
        'is-docker': "^3.0.0",
        'jsdoc': "^4.0.0",
        'jsdoc-fresh': '^5.0.0',
        'jsdoc-region-tag': "^4.0.0",
        'karma': "^6.0.0",
        'karma-chrome-launcher': '^3.0.0',
        'karma-coverage': '^2.0.0',
        'karma-firefox-launcher': "^2.0.0",
        'karma-mocha': "^2.0.0",
        'karma-remap-coverage': "^0.1.5",
        'karma-sourcemap-loader': '^0.4.0',
        'karma-webpack': "^5.0.1",
        'linkinator': '^6.1.2',
        'mocha': "^11.1.0",
        'multiparty': "^4.2.1",
        'mv': "^2.1.1",
        'ncp': "^2.0.0",
        'nock': "^14.0.0-beta.13",
        'null-loader': "^4.0.0",
        'pack-n-play': "^4.0.0",
        'puppeteer': "^24.0.0",
        'sinon': "^21.0.0",
        'stream-browserify': "^3.0.0",
        'tmp': "0.2.5",
        'ts-loader': "^9.5.2",
        'typescript': "^5.8.3",
        'webpack': "^5.35.0",
        'webpack-cli': "^6.0.1"
      },
      'dependencies': {
        'extend': '^3.0.2',
        'https-proxy-agent': "^7.0.1",
        'node-fetch': "^3.3.2",
        'rimraf': "^5.0.1"
      },
      'homepage': "https://github.com/googleapis/google-cloud-node-core/tree/main/packages/gaxios"
    };
  });
  var mm = y((_0x224df6, _0x49263d) => {
    var _0x5b68a5 = gm();
    _0x49263d.exports = {
      'pkg': _0x5b68a5
    };
  });
  var DS = y(_0xca4303 => {
    var _0x49ef0c = _0xca4303 && _0xca4303.__importDefault || function (_0x68e425) {
      return _0x68e425 && _0x68e425.__esModule ? _0x68e425 : {
        'default': _0x68e425
      };
    };
    Object.defineProperty(_0xca4303, '__esModule', {
      'value': true
    });
    _0xca4303.GaxiosError = _0xca4303.GAXIOS_ERROR_SYMBOL = undefined;
    _0xca4303.defaultErrorRedactor = _0x578c18;
    var _0x195571 = _0x49ef0c(RN());
    var _0xa4fbed = _0x49ef0c(mm());
    var _0x44cc25 = _0xa4fbed["default"].pkg;
    _0xca4303.GAXIOS_ERROR_SYMBOL = Symbol["for"](_0x44cc25.name + "-gaxios-error");
    class _0x429c31 extends Error {
      ["config"];
      ["response"];
      ["code"];
      ["status"];
      ["error"];
      [_0xca4303.GAXIOS_ERROR_SYMBOL] = _0x44cc25.version;
      static [Symbol.hasInstance](_0x3a260e) {
        if (_0x3a260e && typeof _0x3a260e === "object" && _0xca4303.GAXIOS_ERROR_SYMBOL in _0x3a260e && _0x3a260e[_0xca4303.GAXIOS_ERROR_SYMBOL] === _0x44cc25.version) {
          return true;
        }
        return Function.prototype[Symbol.hasInstance].call(_0x429c31, _0x3a260e);
      }
      constructor(_0x233470, _0x22d34d, _0x4ad389, _0x2c0861) {
        super(_0x233470, {
          'cause': _0x2c0861
        });
        this.config = _0x22d34d;
        this.response = _0x4ad389;
        this.error = _0x2c0861 instanceof Error ? _0x2c0861 : undefined;
        0x0;
        this.config = _0x195571["default"](true, {}, _0x22d34d);
        if (this.response) {
          0x0;
          this.response.config = _0x195571['default'](true, {}, this.response.config);
        }
        if (this.response) {
          try {
            this.response.data = _0x108ff1(this.config.responseType, this.response?.["bodyUsed"] ? this.response?.["data"] : undefined);
          } catch {}
          this.status = this.response.status;
        }
        if (_0x2c0861 instanceof DOMException) {
          this.code = _0x2c0861.name;
        } else {
          if (_0x2c0861 && typeof _0x2c0861 === "object" && "code" in _0x2c0861 && (typeof _0x2c0861.code === "string" || typeof _0x2c0861.code === "number")) {
            this.code = _0x2c0861.code;
          }
        }
      }
      static ["extractAPIErrorFromResponse"](_0xd51653, _0x117e80 = "The request failed") {
        let _0x84b52a = _0x117e80;
        if (typeof _0xd51653.data === 'string') {
          _0x84b52a = _0xd51653.data;
        }
        if (_0xd51653.data && typeof _0xd51653.data === "object" && 'error' in _0xd51653.data && _0xd51653.data.error && !_0xd51653.ok) {
          if (typeof _0xd51653.data.error === "string") {
            return {
              'message': _0xd51653.data.error,
              'code': _0xd51653.status,
              'status': _0xd51653.statusText
            };
          }
          if (typeof _0xd51653.data.error === "object") {
            _0x84b52a = "message" in _0xd51653.data.error && typeof _0xd51653.data.error.message === "string" ? _0xd51653.data.error.message : _0x84b52a;
            let _0x3244e3 = "status" in _0xd51653.data.error && typeof _0xd51653.data.error.status === "string" ? _0xd51653.data.error.status : _0xd51653.statusText;
            let _0x5d4d11 = "code" in _0xd51653.data.error && typeof _0xd51653.data.error.code === "number" ? _0xd51653.data.error.code : _0xd51653.status;
            if ("errors" in _0xd51653.data.error && Array.isArray(_0xd51653.data.error.errors)) {
              let _0x512220 = [];
              for (let _0x13e421 of _0xd51653.data.error.errors) if (typeof _0x13e421 === "object" && "message" in _0x13e421 && typeof _0x13e421.message === "string") {
                _0x512220.push(_0x13e421.message);
              }
              return Object.assign({
                'message': _0x512220.join("\n") || _0x84b52a,
                'code': _0x5d4d11,
                'status': _0x3244e3
              }, _0xd51653.data.error);
            }
            return Object.assign({
              'message': _0x84b52a,
              'code': _0x5d4d11,
              'status': _0x3244e3
            }, _0xd51653.data.error);
          }
        }
        return {
          'message': _0x84b52a,
          'code': _0xd51653.status,
          'status': _0xd51653.statusText
        };
      }
    }
    _0xca4303.GaxiosError = _0x429c31;
    function _0x108ff1(_0x59e492, _0x420136) {
      switch (_0x59e492) {
        case "stream":
          return _0x420136;
        case 'json':
          return JSON.parse(JSON.stringify(_0x420136));
        case "arraybuffer":
          return JSON.parse(Buffer.from(_0x420136).toString("utf8"));
        case "blob":
          return JSON.parse(_0x420136.text());
        default:
          return _0x420136;
      }
    }
    function _0x578c18(_0x351267) {
      function _0x33d62e(_0x16095b) {
        if (!_0x16095b) {
          return;
        }
        _0x16095b.forEach((_0x2c7f13, _0x561242) => {
          if (/^authentication$/i.test(_0x561242) || /^authorization$/i.test(_0x561242) || /secret/i.test(_0x561242)) {
            _0x16095b.set(_0x561242, "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.");
          }
        });
      }
      function _0x272cdf(_0x3af288, _0x47e4e9) {
        if (typeof _0x3af288 === "object" && _0x3af288 !== null && typeof _0x3af288[_0x47e4e9] === "string") {
          let _0x2fa196 = _0x3af288[_0x47e4e9];
          if (/grant_type=/i.test(_0x2fa196) || /assertion=/i.test(_0x2fa196) || /secret/i.test(_0x2fa196)) {
            _0x3af288[_0x47e4e9] = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
          }
        }
      }
      function _0x3995ee(_0x21de97) {
        if (!_0x21de97 || typeof _0x21de97 !== "object") {
          return;
        } else {
          if (_0x21de97 instanceof FormData || _0x21de97 instanceof URLSearchParams || 'forEach' in _0x21de97 && "set" in _0x21de97) {
            _0x21de97.forEach((_0x3bfe83, _0x307fd3) => {
              if (["grant_type", "assertion"].includes(_0x307fd3) || /secret/.test(_0x307fd3)) {
                _0x21de97.set(_0x307fd3, "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.");
              }
            });
          } else {
            if ("grant_type" in _0x21de97) {
              _0x21de97.grant_type = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
            }
            if ('assertion' in _0x21de97) {
              _0x21de97.assertion = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
            }
            if ('client_secret' in _0x21de97) {
              _0x21de97.client_secret = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
            }
          }
        }
      }
      if (_0x351267.config) {
        _0x33d62e(_0x351267.config.headers);
        _0x272cdf(_0x351267.config, "data");
        _0x3995ee(_0x351267.config.data);
        _0x272cdf(_0x351267.config, "body");
        _0x3995ee(_0x351267.config.body);
        if (_0x351267.config.url.searchParams.has("token")) {
          _0x351267.config.url.searchParams.set("token", "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.");
        }
        if (_0x351267.config.url.searchParams.has('client_secret')) {
          _0x351267.config.url.searchParams.set("client_secret", "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.");
        }
      }
      if (_0x351267.response) {
        _0x578c18({
          'config': _0x351267.response.config
        });
        _0x33d62e(_0x351267.response.headers);
        if (_0x351267.response.bodyUsed) {
          _0x272cdf(_0x351267.response, "data");
          _0x3995ee(_0x351267.response.data);
        }
      }
      return _0x351267;
    }
  });
  var em = y(_0xc9f29a => {
    Object.defineProperty(_0xc9f29a, '__esModule', {
      'value': true
    });
    _0xc9f29a.getRetryConfig = _0x1dd5d1;
    async function _0x1dd5d1(_0x253263) {
      let _0x1a563c = _0x38f7cc(_0x253263);
      if (!_0x253263 || !_0x253263.config || !_0x1a563c && !_0x253263.config.retry) {
        return {
          'shouldRetry': false
        };
      }
      _0x1a563c = _0x1a563c || {};
      _0x1a563c.currentRetryAttempt = _0x1a563c.currentRetryAttempt || 0x0;
      _0x1a563c.retry = _0x1a563c.retry === undefined || _0x1a563c.retry === null ? 0x3 : _0x1a563c.retry;
      _0x1a563c.httpMethodsToRetry = _0x1a563c.httpMethodsToRetry || ["GET", "HEAD", "PUT", "OPTIONS", 'DELETE'];
      _0x1a563c.noResponseRetries = _0x1a563c.noResponseRetries === undefined || _0x1a563c.noResponseRetries === null ? 0x2 : _0x1a563c.noResponseRetries;
      _0x1a563c.retryDelayMultiplier = _0x1a563c.retryDelayMultiplier ? _0x1a563c.retryDelayMultiplier : 0x2;
      _0x1a563c.timeOfFirstRequest = _0x1a563c.timeOfFirstRequest ? _0x1a563c.timeOfFirstRequest : Date.now();
      _0x1a563c.totalTimeout = _0x1a563c.totalTimeout ? _0x1a563c.totalTimeout : Number.MAX_SAFE_INTEGER;
      _0x1a563c.maxRetryDelay = _0x1a563c.maxRetryDelay ? _0x1a563c.maxRetryDelay : Number.MAX_SAFE_INTEGER;
      let _0x582bb4 = [[0x64, 0xc7], [0x198, 0x198], [0x1ad, 0x1ad], [0x1f4, 0x257]];
      _0x1a563c.statusCodesToRetry = _0x1a563c.statusCodesToRetry || _0x582bb4;
      _0x253263.config.retryConfig = _0x1a563c;
      if (!(await (_0x1a563c.shouldRetry || _0x1584a3)(_0x253263))) {
        return {
          'shouldRetry': false,
          'config': _0x253263.config
        };
      }
      let _0x45a905 = _0x441c90(_0x1a563c);
      _0x253263.config.retryConfig.currentRetryAttempt += 0x1;
      let _0x3c4e21 = _0x1a563c.retryBackoff ? _0x1a563c.retryBackoff(_0x253263, _0x45a905) : new Promise(_0x1fd6cd => {
        setTimeout(_0x1fd6cd, _0x45a905);
      });
      if (_0x1a563c.onRetryAttempt) {
        await _0x1a563c.onRetryAttempt(_0x253263);
      }
      await _0x3c4e21;
      return {
        'shouldRetry': true,
        'config': _0x253263.config
      };
    }
    function _0x1584a3(_0x595d6e) {
      let _0x3f50bd = _0x38f7cc(_0x595d6e);
      if (_0x595d6e.config.signal?.["aborted"] && _0x595d6e.code !== "TimeoutError" || _0x595d6e.code === "AbortError") {
        return false;
      }
      if (!_0x3f50bd || _0x3f50bd.retry === 0x0) {
        return false;
      }
      if (!_0x595d6e.response && (_0x3f50bd.currentRetryAttempt || 0x0) >= _0x3f50bd.noResponseRetries) {
        return false;
      }
      if (!_0x3f50bd.httpMethodsToRetry || !_0x3f50bd.httpMethodsToRetry.includes(_0x595d6e.config.method?.["toUpperCase"]() || "GET")) {
        return false;
      }
      if (_0x595d6e.response && _0x595d6e.response.status) {
        let _0x1c04a8 = false;
        for (let [_0x4f6ccd, _0x520a84] of _0x3f50bd.statusCodesToRetry) {
          let _0x3bdd3e = _0x595d6e.response.status;
          if (_0x3bdd3e >= _0x4f6ccd && _0x3bdd3e <= _0x520a84) {
            _0x1c04a8 = true;
            break;
          }
        }
        if (!_0x1c04a8) {
          return false;
        }
      }
      _0x3f50bd.currentRetryAttempt = _0x3f50bd.currentRetryAttempt || 0x0;
      if (_0x3f50bd.currentRetryAttempt >= _0x3f50bd.retry) {
        return false;
      }
      return true;
    }
    function _0x38f7cc(_0x957943) {
      if (_0x957943 && _0x957943.config && _0x957943.config.retryConfig) {
        return _0x957943.config.retryConfig;
      }
      return;
    }
    function _0x441c90(_0x10f7d1) {
      let _0x58b83d = (_0x10f7d1.currentRetryAttempt ? 0x0 : _0x10f7d1.retryDelay ?? 0x64) + (Math.pow(_0x10f7d1.retryDelayMultiplier, _0x10f7d1.currentRetryAttempt) - 0x1) / 0x2 * 0x3e8;
      let _0x34e35b = _0x10f7d1.totalTimeout - (Date.now() - _0x10f7d1.timeOfFirstRequest);
      return Math.min(_0x58b83d, _0x34e35b, _0x10f7d1.maxRetryDelay);
    }
  });
  var WS = y(_0xfca3bf => {
    Object.defineProperty(_0xfca3bf, "__esModule", {
      'value': true
    });
    _0xfca3bf.GaxiosInterceptorManager = undefined;
    class _0x497a18 extends Set {}
    _0xfca3bf.GaxiosInterceptorManager = _0x497a18;
  });
  var VS = y((_0x2942cf, _0x18cf50) => {
    _0x18cf50.exports = function (_0x39c478, _0x2a0a5d) {
      _0x2a0a5d = _0x2a0a5d || {};
      var _0x4f99d5 = typeof _0x39c478;
      if (_0x4f99d5 === "string" && _0x39c478.length > 0x0) {
        return _0x2a7823(_0x39c478);
      } else {
        if (_0x4f99d5 === "number" && isFinite(_0x39c478)) {
          return _0x2a0a5d.long ? _0x57f90f(_0x39c478) : _0x2eaa43(_0x39c478);
        }
      }
      throw Error("val is not a non-empty string or a valid number. val=" + JSON.stringify(_0x39c478));
    };
    function _0x2a7823(_0x4304c8) {
      _0x4304c8 = String(_0x4304c8);
      if (_0x4304c8.length > 0x64) {
        return;
      }
      var _0xabadfd = /^(-?(?:\d+)?\.?\d+) *(milliseconds?|msecs?|ms|seconds?|secs?|s|minutes?|mins?|m|hours?|hrs?|h|days?|d|weeks?|w|years?|yrs?|y)?$/i.exec(_0x4304c8);
      if (!_0xabadfd) {
        return;
      }
      var _0x3650dd = parseFloat(_0xabadfd[0x1]);
      var _0x26132c = (_0xabadfd[0x2] || 'ms').toLowerCase();
      switch (_0x26132c) {
        case "years":
        case "year":
        case "yrs":
        case 'yr':
        case 'y':
          return _0x3650dd * 31557600000;
        case "weeks":
        case "week":
        case 'w':
          return _0x3650dd * 604800000;
        case "days":
        case "day":
        case 'd':
          return _0x3650dd * 86400000;
        case "hours":
        case "hour":
        case 'hrs':
        case 'hr':
        case 'h':
          return _0x3650dd * 3600000;
        case "minutes":
        case "minute":
        case "mins":
        case "min":
        case 'm':
          return _0x3650dd * 60000;
        case "seconds":
        case "second":
        case "secs":
        case "sec":
        case 's':
          return _0x3650dd * 0x3e8;
        case "milliseconds":
        case 'millisecond':
        case "msecs":
        case "msec":
        case 'ms':
          return _0x3650dd;
        default:
          return;
      }
    }
    function _0x2eaa43(_0x9a62e7) {
      var _0x4baa4a = Math.abs(_0x9a62e7);
      if (_0x4baa4a >= 86400000) {
        return Math.round(_0x9a62e7 / 86400000) + 'd';
      }
      if (_0x4baa4a >= 3600000) {
        return Math.round(_0x9a62e7 / 3600000) + 'h';
      }
      if (_0x4baa4a >= 60000) {
        return Math.round(_0x9a62e7 / 60000) + 'm';
      }
      if (_0x4baa4a >= 0x3e8) {
        return Math.round(_0x9a62e7 / 0x3e8) + 's';
      }
      return _0x9a62e7 + 'ms';
    }
    function _0x57f90f(_0x405804) {
      var _0x134a76 = Math.abs(_0x405804);
      if (_0x134a76 >= 86400000) {
        return _0x308ef5(_0x405804, _0x134a76, 86400000, 'day');
      }
      if (_0x134a76 >= 3600000) {
        return _0x308ef5(_0x405804, _0x134a76, 3600000, "hour");
      }
      if (_0x134a76 >= 60000) {
        return _0x308ef5(_0x405804, _0x134a76, 60000, 'minute');
      }
      if (_0x134a76 >= 0x3e8) {
        return _0x308ef5(_0x405804, _0x134a76, 0x3e8, 'second');
      }
      return _0x405804 + " ms";
    }
    function _0x308ef5(_0x58dfff, _0x104efd, _0x5f4848, _0x5dd220) {
      var _0x5da28b = _0x104efd >= _0x5f4848 * 1.5;
      return Math.round(_0x58dfff / _0x5f4848) + " " + _0x5dd220 + (_0x5da28b ? 's' : '');
    }
  });
  var TS = y((_0x17cc27, _0x1eed53) => {
    function _0x4d120b(_0x3b1a04) {
      _0x5a9805.debug = _0x5a9805;
      _0x5a9805['default'] = _0x5a9805;
      _0x5a9805.coerce = _0x452d37;
      _0x5a9805.disable = _0x275b52;
      _0x5a9805.enable = _0x592553;
      _0x5a9805.enabled = _0x39ea70;
      _0x5a9805.humanize = VS();
      _0x5a9805.destroy = _0xb37770;
      Object.keys(_0x3b1a04).forEach(_0x2d0e27 => {
        _0x5a9805[_0x2d0e27] = _0x3b1a04[_0x2d0e27];
      });
      _0x5a9805.names = [];
      _0x5a9805.skips = [];
      _0x5a9805.formatters = {};
      function _0x5b23a2(_0x5ad621) {
        let _0x48daec = 0x0;
        for (let _0x184606 = 0x0; _0x184606 < _0x5ad621.length; _0x184606++) {
          _0x48daec = (_0x48daec << 0x5) - _0x48daec + _0x5ad621.charCodeAt(_0x184606);
          _0x48daec |= 0x0;
        }
        return _0x5a9805.colors[Math.abs(_0x48daec) % _0x5a9805.colors.length];
      }
      _0x5a9805.selectColor = _0x5b23a2;
      function _0x5a9805(_0x37825f) {
        let _0x3e5338;
        let _0x40b616 = null;
        let _0x1cc3e9;
        let _0x2a5d71;
        function _0x7bcb4a(..._0x14b8b0) {
          if (!_0x7bcb4a.enabled) {
            return;
          }
          let _0x287fb2 = Number(new Date());
          let _0x2646be = _0x287fb2 - (_0x3e5338 || _0x287fb2);
          _0x7bcb4a.diff = _0x2646be;
          _0x7bcb4a.prev = _0x3e5338;
          _0x7bcb4a.curr = _0x287fb2;
          _0x3e5338 = _0x287fb2;
          _0x14b8b0[0x0] = _0x5a9805.coerce(_0x14b8b0[0x0]);
          if (typeof _0x14b8b0[0x0] !== "string") {
            _0x14b8b0.unshift('%O');
          }
          let _0x10fc8c = 0x0;
          _0x14b8b0[0x0] = _0x14b8b0[0x0].replace(/%([a-zA-Z%])/g, (_0x2a0cec, _0x154444) => {
            if (_0x2a0cec === '%%') {
              return '%';
            }
            _0x10fc8c++;
            let _0xdc73aa = _0x5a9805.formatters[_0x154444];
            if (typeof _0xdc73aa === "function") {
              let _0x58d3f5 = _0x14b8b0[_0x10fc8c];
              _0x2a0cec = _0xdc73aa.call(_0x7bcb4a, _0x58d3f5);
              _0x14b8b0.splice(_0x10fc8c, 0x1);
              _0x10fc8c--;
            }
            return _0x2a0cec;
          });
          _0x5a9805.formatArgs.call(_0x7bcb4a, _0x14b8b0);
          (_0x7bcb4a.log || _0x5a9805.log).apply(_0x7bcb4a, _0x14b8b0);
        }
        _0x7bcb4a.namespace = _0x37825f;
        _0x7bcb4a.useColors = _0x5a9805.useColors();
        _0x7bcb4a.color = _0x5a9805.selectColor(_0x37825f);
        _0x7bcb4a.extend = _0x3bbbef;
        _0x7bcb4a.destroy = _0x5a9805.destroy;
        Object.defineProperty(_0x7bcb4a, "enabled", {
          'enumerable': true,
          'configurable': false,
          'get': () => {
            if (_0x40b616 !== null) {
              return _0x40b616;
            }
            if (_0x1cc3e9 !== _0x5a9805.namespaces) {
              _0x1cc3e9 = _0x5a9805.namespaces;
              _0x2a5d71 = _0x5a9805.enabled(_0x37825f);
            }
            return _0x2a5d71;
          },
          'set': _0xd8ff32 => {
            _0x40b616 = _0xd8ff32;
          }
        });
        if (typeof _0x5a9805.init === "function") {
          _0x5a9805.init(_0x7bcb4a);
        }
        return _0x7bcb4a;
      }
      function _0x3bbbef(_0x140c60, _0x1b3bdf) {
        let _0xcd41b0 = _0x5a9805(this.namespace + (typeof _0x1b3bdf > 'u' ? ':' : _0x1b3bdf) + _0x140c60);
        _0xcd41b0.log = this.log;
        return _0xcd41b0;
      }
      function _0x592553(_0x31f81d) {
        _0x5a9805.save(_0x31f81d);
        _0x5a9805.namespaces = _0x31f81d;
        _0x5a9805.names = [];
        _0x5a9805.skips = [];
        let _0x172254 = (typeof _0x31f81d === "string" ? _0x31f81d : '').trim().replace(/\s+/g, ',').split(',').filter(Boolean);
        for (let _0x1ad18f of _0x172254) if (_0x1ad18f[0x0] === '-') {
          _0x5a9805.skips.push(_0x1ad18f.slice(0x1));
        } else {
          _0x5a9805.names.push(_0x1ad18f);
        }
      }
      function _0x14c9a4(_0xf01b0, _0x3b5628) {
        let _0x4b07bc = 0x0;
        let _0x8f4046 = 0x0;
        let _0x396714 = -0x1;
        let _0x4253c3 = 0x0;
        while (_0x4b07bc < _0xf01b0.length) {
          if (_0x8f4046 < _0x3b5628.length && (_0x3b5628[_0x8f4046] === _0xf01b0[_0x4b07bc] || _0x3b5628[_0x8f4046] === '*')) {
            if (_0x3b5628[_0x8f4046] === '*') {
              _0x396714 = _0x8f4046;
              _0x4253c3 = _0x4b07bc;
              _0x8f4046++;
            } else {
              _0x4b07bc++;
              _0x8f4046++;
            }
          } else {
            if (_0x396714 !== -0x1) {
              _0x8f4046 = _0x396714 + 0x1;
              _0x4253c3++;
              _0x4b07bc = _0x4253c3;
            } else {
              return false;
            }
          }
        }
        while (_0x8f4046 < _0x3b5628.length && _0x3b5628[_0x8f4046] === '*') {
          _0x8f4046++;
        }
        return _0x8f4046 === _0x3b5628.length;
      }
      function _0x275b52() {
        let _0x38685f = [..._0x5a9805.names, ..._0x5a9805.skips.map(_0x49d5d6 => '-' + _0x49d5d6)].join(',');
        _0x5a9805.enable('');
        return _0x38685f;
      }
      function _0x39ea70(_0x399c15) {
        for (let _0x29672d of _0x5a9805.skips) if (_0x14c9a4(_0x399c15, _0x29672d)) {
          return false;
        }
        for (let _0x3b60ec of _0x5a9805.names) if (_0x14c9a4(_0x399c15, _0x3b60ec)) {
          return true;
        }
        return false;
      }
      function _0x452d37(_0x5cccfc) {
        if (_0x5cccfc instanceof Error) {
          return _0x5cccfc.stack || _0x5cccfc.message;
        }
        return _0x5cccfc;
      }
      function _0xb37770() {
        console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
      }
      _0x5a9805.enable(_0x5a9805.load());
      return _0x5a9805;
    }
    _0x1eed53.exports = _0x4d120b;
  });
  var Go = y((_0x31553f, _0x95d64a) => {
    _0x31553f.formatArgs = _0x2826d5;
    _0x31553f.save = _0x5e1005;
    _0x31553f.load = _0xbc573b;
    _0x31553f.useColors = _0x1eb179;
    _0x31553f.storage = _0xa9a32b();
    _0x31553f.destroy = (() => {
      let _0x1dd57c = false;
      return () => {
        if (!_0x1dd57c) {
          _0x1dd57c = true;
          console.warn("Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
        }
      };
    })();
    _0x31553f.colors = ['#0000CC', "#0000FF", "#0033CC", "#0033FF", "#0066CC", "#0066FF", "#0099CC", "#0099FF", "#00CC00", "#00CC33", "#00CC66", "#00CC99", "#00CCCC", "#00CCFF", "#3300CC", "#3300FF", "#3333CC", "#3333FF", "#3366CC", "#3366FF", "#3399CC", "#3399FF", "#33CC00", "#33CC33", "#33CC66", "#33CC99", "#33CCCC", '#33CCFF', "#6600CC", "#6600FF", '#6633CC', "#6633FF", "#66CC00", '#66CC33', "#9900CC", "#9900FF", "#9933CC", "#9933FF", "#99CC00", "#99CC33", "#CC0000", "#CC0033", "#CC0066", '#CC0099', "#CC00CC", "#CC00FF", "#CC3300", "#CC3333", "#CC3366", "#CC3399", "#CC33CC", "#CC33FF", '#CC6600', '#CC6633', "#CC9900", "#CC9933", '#CCCC00', "#CCCC33", "#FF0000", "#FF0033", "#FF0066", "#FF0099", '#FF00CC', "#FF00FF", "#FF3300", "#FF3333", "#FF3366", "#FF3399", "#FF33CC", "#FF33FF", "#FF6600", "#FF6633", "#FF9900", "#FF9933", '#FFCC00', "#FFCC33"];
    function _0x1eb179() {
      if (typeof window < 'u' && window.process && (window.process.type === "renderer" || window.process.__nwjs)) {
        return true;
      }
      if (typeof navigator < 'u' && navigator.userAgent && navigator.userAgent.toLowerCase().match(/(edge|trident)\/(\d+)/)) {
        return false;
      }
      let _0x4418ff;
      return typeof document < 'u' && document.documentElement && document.documentElement.style && document.documentElement.style.WebkitAppearance || typeof window < 'u' && window.console && (window.console.firebug || window.console.exception && window.console.table) || typeof navigator < 'u' && navigator.userAgent && (_0x4418ff = navigator.userAgent.toLowerCase().match(/firefox\/(\d+)/)) && parseInt(_0x4418ff[0x1], 0xa) >= 0x1f || typeof navigator < 'u' && navigator.userAgent && navigator.userAgent.toLowerCase().match(/applewebkit\/(\d+)/);
    }
    function _0x2826d5(_0x2b4707) {
      _0x2b4707[0x0] = (this.useColors ? '%c' : '') + this.namespace + (this.useColors ? " %c" : " ") + _0x2b4707[0x0] + (this.useColors ? "%c " : " ") + '+' + _0x95d64a.exports.humanize(this.diff);
      if (!this.useColors) {
        return;
      }
      let _0x182345 = "color: " + this.color;
      _0x2b4707.splice(0x1, 0x0, _0x182345, "color: inherit");
      let _0x3a2155 = 0x0;
      let _0x52546f = 0x0;
      _0x2b4707[0x0].replace(/%[a-zA-Z%]/g, _0x44850a => {
        if (_0x44850a === '%%') {
          return;
        }
        _0x3a2155++;
        if (_0x44850a === '%c') {
          _0x52546f = _0x3a2155;
        }
      });
      _0x2b4707.splice(_0x52546f, 0x0, _0x182345);
    }
    _0x31553f.log = console.debug || console.log || (() => {});
    function _0x5e1005(_0x3bb9e1) {
      try {
        if (_0x3bb9e1) {
          _0x31553f.storage.setItem("debug", _0x3bb9e1);
        } else {
          _0x31553f.storage.removeItem("debug");
        }
      } catch (_0xbddbf3) {}
    }
    function _0xbc573b() {
      let _0x1b9307;
      try {
        _0x1b9307 = _0x31553f.storage.getItem("debug") || _0x31553f.storage.getItem("DEBUG");
      } catch (_0x498c84) {}
      if (!_0x1b9307 && typeof process < 'u' && "env" in process) {
        _0x1b9307 = process.env.DEBUG;
      }
      return _0x1b9307;
    }
    function _0xa9a32b() {
      try {
        return localStorage;
      } catch (_0x3d5efc) {}
    }
    _0x95d64a.exports = TS()(_0x31553f);
    var {
      formatters: _0x48b2c4
    } = _0x95d64a.exports;
    _0x48b2c4.j = function (_0x5f2acc) {
      try {
        return JSON.stringify(_0x5f2acc);
      } catch (_0x364de7) {
        return "[UnexpectedJSONParseError]: " + _0x364de7.message;
      }
    };
  });
  var Do = y((_0x3133b8, _0x4eaa78) => {
    _0x4eaa78.exports = (_0x5ae0c5, _0x41faf3 = process.argv) => {
      let _0x50f261 = _0x5ae0c5.startsWith('-') ? '' : _0x5ae0c5.length === 0x1 ? '-' : '--';
      let _0x1c71bc = _0x41faf3.indexOf(_0x50f261 + _0x5ae0c5);
      let _0x22ee94 = _0x41faf3.indexOf('--');
      return _0x1c71bc !== -0x1 && (_0x22ee94 === -0x1 || _0x1c71bc < _0x22ee94);
    };
  });
  var To = y((_0x54cff3, _0x493cea) => {
    var _0x358860 = e('os');
    var _0x3cc356 = e("tty");
    var _0x472261 = Do();
    var {
      env: _0x26282e
    } = process;
    var _0x3ab9f3;
    if (_0x472261("no-color") || _0x472261("no-colors") || _0x472261("color=false") || _0x472261('color=never')) {
      _0x3ab9f3 = 0x0;
    } else {
      if (_0x472261("color") || _0x472261("colors") || _0x472261("color=true") || _0x472261("color=always")) {
        _0x3ab9f3 = 0x1;
      }
    }
    if ("FORCE_COLOR" in _0x26282e) {
      if (_0x26282e.FORCE_COLOR === "true") {
        _0x3ab9f3 = 0x1;
      } else {
        if (_0x26282e.FORCE_COLOR === "false") {
          _0x3ab9f3 = 0x0;
        } else {
          _0x3ab9f3 = _0x26282e.FORCE_COLOR.length === 0x0 ? 0x1 : Math.min(parseInt(_0x26282e.FORCE_COLOR, 0xa), 0x3);
        }
      }
    }
    function _0x2d21d8(_0x5250ec) {
      if (_0x5250ec === 0x0) {
        return false;
      }
      return {
        'level': _0x5250ec,
        'hasBasic': true,
        'has256': _0x5250ec >= 0x2,
        'has16m': _0x5250ec >= 0x3
      };
    }
    function _0x5ba852(_0x2a5e32, _0x13ca6a) {
      if (_0x3ab9f3 === 0x0) {
        return 0x0;
      }
      if (_0x472261("color=16m") || _0x472261("color=full") || _0x472261("color=truecolor")) {
        return 0x3;
      }
      if (_0x472261("color=256")) {
        return 0x2;
      }
      if (_0x2a5e32 && !_0x13ca6a && _0x3ab9f3 === undefined) {
        return 0x0;
      }
      let _0x3a4b4b = _0x3ab9f3 || 0x0;
      if (_0x26282e.TERM === "dumb") {
        return _0x3a4b4b;
      }
      if (process.platform === "win32") {
        let _0x513992 = _0x358860.release().split('.');
        if (Number(_0x513992[0x0]) >= 0xa && Number(_0x513992[0x2]) >= 0x295a) {
          return Number(_0x513992[0x2]) >= 0x3a53 ? 0x3 : 0x2;
        }
        return 0x1;
      }
      if ('CI' in _0x26282e) {
        if (["TRAVIS", "CIRCLECI", "APPVEYOR", 'GITLAB_CI', 'GITHUB_ACTIONS', "BUILDKITE"].some(_0x1fc8b3 => _0x1fc8b3 in _0x26282e) || _0x26282e.CI_NAME === 'codeship') {
          return 0x1;
        }
        return _0x3a4b4b;
      }
      if ('TEAMCITY_VERSION' in _0x26282e) {
        return /^(9\.(0*[1-9]\d*)\.|\d{2,}\.)/.test(_0x26282e.TEAMCITY_VERSION) ? 0x1 : 0x0;
      }
      if (_0x26282e.COLORTERM === "truecolor") {
        return 0x3;
      }
      if ('TERM_PROGRAM' in _0x26282e) {
        let _0x140cab = parseInt((_0x26282e.TERM_PROGRAM_VERSION || '').split('.')[0x0], 0xa);
        switch (_0x26282e.TERM_PROGRAM) {
          case "iTerm.app":
            return _0x140cab >= 0x3 ? 0x3 : 0x2;
          case "Apple_Terminal":
            return 0x2;
        }
      }
      if (/-256(color)?$/i.test(_0x26282e.TERM)) {
        return 0x2;
      }
      if (/^screen|^xterm|^vt100|^vt220|^rxvt|color|ansi|cygwin|linux/i.test(_0x26282e.TERM)) {
        return 0x1;
      }
      if ("COLORTERM" in _0x26282e) {
        return 0x1;
      }
      return _0x3a4b4b;
    }
    function _0x57b782(_0x4ec6ac) {
      let _0x331a24 = _0x5ba852(_0x4ec6ac, _0x4ec6ac && _0x4ec6ac.isTTY);
      return _0x2d21d8(_0x331a24);
    }
    _0x493cea.exports = {
      'supportsColor': _0x57b782,
      'stdout': _0x2d21d8(_0x5ba852(true, _0x3cc356.isatty(0x1))),
      'stderr': _0x2d21d8(_0x5ba852(true, _0x3cc356.isatty(0x2)))
    };
  });
  var ho = y((_0x23c85c, _0x3845c9) => {
    var _0x40d9a7 = e("tty");
    var _0x53acf5 = e("util");
    _0x23c85c.init = _0x378686;
    _0x23c85c.log = _0x22c7b4;
    _0x23c85c.formatArgs = _0x5c8d9f;
    _0x23c85c.save = _0x490774;
    _0x23c85c.load = _0x418124;
    _0x23c85c.useColors = _0x51ad36;
    _0x23c85c.destroy = _0x53acf5.deprecate(() => {}, "Instance method `debug.destroy()` is deprecated and no longer does anything. It will be removed in the next major version of `debug`.");
    _0x23c85c.colors = [0x6, 0x2, 0x3, 0x4, 0x5, 0x1];
    try {
      let _0x31fefc = To();
      if (_0x31fefc && (_0x31fefc.stderr || _0x31fefc).level >= 0x2) {
        _0x23c85c.colors = [0x14, 0x15, 0x1a, 0x1b, 0x20, 0x21, 0x26, 0x27, 0x28, 0x29, 0x2a, 0x2b, 0x2c, 0x2d, 0x38, 0x39, 0x3e, 0x3f, 0x44, 0x45, 0x4a, 0x4b, 0x4c, 0x4d, 0x4e, 0x4f, 0x50, 0x51, 0x5c, 0x5d, 0x62, 0x63, 0x70, 0x71, 0x80, 0x81, 0x86, 0x87, 0x94, 0x95, 0xa0, 0xa1, 0xa2, 0xa3, 0xa4, 0xa5, 0xa6, 0xa7, 0xa8, 0xa9, 0xaa, 0xab, 0xac, 0xad, 0xb2, 0xb3, 0xb8, 0xb9, 0xc4, 0xc5, 0xc6, 0xc7, 0xc8, 0xc9, 0xca, 0xcb, 0xcc, 0xcd, 0xce, 0xcf, 0xd0, 0xd1, 0xd6, 0xd7, 0xdc, 0xdd];
      }
    } catch (_0x27b9e0) {}
    _0x23c85c.inspectOpts = Object.keys(process.env).filter(_0x1f5b1c => {
      return /^debug_/i.test(_0x1f5b1c);
    }).reduce((_0x22e8e6, _0x423853) => {
      let _0xa210b3 = _0x423853.substring(0x6).toLowerCase().replace(/_([a-z])/g, (_0x3e608e, _0x1ba2ae) => {
        return _0x1ba2ae.toUpperCase();
      });
      let _0xa7179a = process.env[_0x423853];
      if (/^(yes|on|true|enabled)$/i.test(_0xa7179a)) {
        _0xa7179a = true;
      } else {
        if (/^(no|off|false|disabled)$/i.test(_0xa7179a)) {
          _0xa7179a = false;
        } else {
          if (_0xa7179a === "null") {
            _0xa7179a = null;
          } else {
            _0xa7179a = Number(_0xa7179a);
          }
        }
      }
      _0x22e8e6[_0xa210b3] = _0xa7179a;
      return _0x22e8e6;
    }, {});
    function _0x51ad36() {
      return "colors" in _0x23c85c.inspectOpts ? Boolean(_0x23c85c.inspectOpts.colors) : _0x40d9a7.isatty(process.stderr.fd);
    }
    function _0x5c8d9f(_0x39d0f8) {
      let {
        namespace: _0x14090b,
        useColors: _0x5753c1
      } = this;
      if (_0x5753c1) {
        let _0x38a175 = this.color;
        let _0x3558c9 = "[3" + (_0x38a175 < 0x8 ? _0x38a175 : "8;5;" + _0x38a175);
        let _0x7cffa4 = "  " + _0x3558c9 + ";1m" + _0x14090b + " [0m";
        _0x39d0f8[0x0] = _0x7cffa4 + _0x39d0f8[0x0].split("\n").join("\n" + _0x7cffa4);
        _0x39d0f8.push(_0x3558c9 + 'm+' + _0x3845c9.exports.humanize(this.diff) + "[0m");
      } else {
        _0x39d0f8[0x0] = _0x237bcb() + _0x14090b + " " + _0x39d0f8[0x0];
      }
    }
    function _0x237bcb() {
      if (_0x23c85c.inspectOpts.hideDate) {
        return '';
      }
      return new Date().toISOString() + " ";
    }
    function _0x22c7b4(..._0x56219f) {
      return process.stderr.write(_0x53acf5.formatWithOptions(_0x23c85c.inspectOpts, ..._0x56219f) + "\n");
    }
    function _0x490774(_0x55d335) {
      if (_0x55d335) {
        process.env.DEBUG = _0x55d335;
      } else {
        delete process.env.DEBUG;
      }
    }
    function _0x418124() {
      return process.env.DEBUG;
    }
    function _0x378686(_0x2c54fe) {
      _0x2c54fe.inspectOpts = {};
      let _0x1ca8a1 = Object.keys(_0x23c85c.inspectOpts);
      for (let _0x509b76 = 0x0; _0x509b76 < _0x1ca8a1.length; _0x509b76++) {
        _0x2c54fe.inspectOpts[_0x1ca8a1[_0x509b76]] = _0x23c85c.inspectOpts[_0x1ca8a1[_0x509b76]];
      }
    }
    _0x3845c9.exports = TS()(_0x23c85c);
    var {
      formatters: _0x34da02
    } = _0x3845c9.exports;
    _0x34da02.o = function (_0xc43c64) {
      this.inspectOpts.colors = this.useColors;
      return _0x53acf5.inspect(_0xc43c64, this.inspectOpts).split("\n").map(_0x464c1b => _0x464c1b.trim()).join(" ");
    };
    _0x34da02.O = function (_0x165a6e) {
      this.inspectOpts.colors = this.useColors;
      return _0x53acf5.inspect(_0x165a6e, this.inspectOpts);
    };
  });
  var bN = y((_0x474f2f, _0x39e8c1) => {
    if (typeof process > 'u' || process.type === 'renderer' || false || process.__nwjs) {
      _0x39e8c1.exports = Go();
    } else {
      _0x39e8c1.exports = ho();
    }
  });
  var Fo = y(_0x4359b1 => {
    var _0x1c0520 = _0x4359b1 && _0x4359b1.__createBinding || (Object.create ? function (_0x12e82f, _0x29a792, _0xab8a9, _0x5e8e76) {
      if (_0x5e8e76 === undefined) {
        _0x5e8e76 = _0xab8a9;
      }
      var _0x1dcae9 = Object.getOwnPropertyDescriptor(_0x29a792, _0xab8a9);
      if (!_0x1dcae9 || ("get" in _0x1dcae9 ? !_0x29a792.__esModule : _0x1dcae9.writable || _0x1dcae9.configurable)) {
        _0x1dcae9 = {
          'enumerable': true,
          'get': function () {
            return _0x29a792[_0xab8a9];
          }
        };
      }
      Object.defineProperty(_0x12e82f, _0x5e8e76, _0x1dcae9);
    } : function (_0x1268a9, _0x40690c, _0xcd65e0, _0xcb2a57) {
      if (_0xcb2a57 === undefined) {
        _0xcb2a57 = _0xcd65e0;
      }
      _0x1268a9[_0xcb2a57] = _0x40690c[_0xcd65e0];
    });
    var _0x1d49d4 = _0x4359b1 && _0x4359b1.__setModuleDefault || (Object.create ? function (_0x4aed5c, _0x31e09b) {
      Object.defineProperty(_0x4aed5c, "default", {
        'enumerable': true,
        'value': _0x31e09b
      });
    } : function (_0xc0d21c, _0x14d1d7) {
      _0xc0d21c['default'] = _0x14d1d7;
    });
    var _0x3b9237 = _0x4359b1 && _0x4359b1.__importStar || function (_0x3f418f) {
      if (_0x3f418f && _0x3f418f.__esModule) {
        return _0x3f418f;
      }
      var _0x26ac50 = {};
      if (_0x3f418f != null) {
        for (var _0x1baa67 in _0x3f418f) if (_0x1baa67 !== "default" && Object.prototype.hasOwnProperty.call(_0x3f418f, _0x1baa67)) {
          _0x1c0520(_0x26ac50, _0x3f418f, _0x1baa67);
        }
      }
      _0x1d49d4(_0x26ac50, _0x3f418f);
      return _0x26ac50;
    };
    Object.defineProperty(_0x4359b1, "__esModule", {
      'value': true
    });
    _0x4359b1.req = _0x4359b1.json = _0x4359b1.toBuffer = undefined;
    var _0x14ac1d = _0x3b9237(e("http"));
    var _0x26f4ef = _0x3b9237(e("https"));
    async function _0x4694d9(_0x51f1f6) {
      let _0x2e1ded = 0x0;
      let _0x94733e = [];
      for await (let _0x13afe0 of _0x51f1f6) {
        _0x2e1ded += _0x13afe0.length;
        _0x94733e.push(_0x13afe0);
      }
      return Buffer.concat(_0x94733e, _0x2e1ded);
    }
    _0x4359b1.toBuffer = _0x4694d9;
    async function _0x5610b2(_0x179d25) {
      let _0x3b9e32 = (await _0x4694d9(_0x179d25)).toString("utf8");
      try {
        return JSON.parse(_0x3b9e32);
      } catch (_0x577e17) {
        _0x577e17.message += " (input: " + _0x3b9e32 + ')';
        throw _0x577e17;
      }
    }
    _0x4359b1.json = _0x5610b2;
    function _0x1abdfa(_0x20a9be, _0x486db7 = {}) {
      let _0x4c011d = ((typeof _0x20a9be === "string" ? _0x20a9be : _0x20a9be.href).startsWith("https:") ? _0x26f4ef : _0x14ac1d).request(_0x20a9be, _0x486db7);
      let _0x7855c5 = new Promise((_0xb0e4a8, _0x55aa07) => {
        _0x4c011d.once("response", _0xb0e4a8).once("error", _0x55aa07).end();
      });
      _0x4c011d.then = _0x7855c5.then.bind(_0x7855c5);
      return _0x4c011d;
    }
    _0x4359b1.req = _0x1abdfa;
  });
  var hS = y(_0x4a337a => {
    var _0x9cac4b = _0x4a337a && _0x4a337a.__createBinding || (Object.create ? function (_0x5d7ff9, _0x280518, _0x3c8ff2, _0x816233) {
      if (_0x816233 === undefined) {
        _0x816233 = _0x3c8ff2;
      }
      var _0x225b48 = Object.getOwnPropertyDescriptor(_0x280518, _0x3c8ff2);
      if (!_0x225b48 || ("get" in _0x225b48 ? !_0x280518.__esModule : _0x225b48.writable || _0x225b48.configurable)) {
        _0x225b48 = {
          'enumerable': true,
          'get': function () {
            return _0x280518[_0x3c8ff2];
          }
        };
      }
      Object.defineProperty(_0x5d7ff9, _0x816233, _0x225b48);
    } : function (_0x1639e2, _0x4df41f, _0x26d032, _0x12ff81) {
      if (_0x12ff81 === undefined) {
        _0x12ff81 = _0x26d032;
      }
      _0x1639e2[_0x12ff81] = _0x4df41f[_0x26d032];
    });
    var _0xbf8a8b = _0x4a337a && _0x4a337a.__setModuleDefault || (Object.create ? function (_0x4edcc, _0x5e65e1) {
      Object.defineProperty(_0x4edcc, "default", {
        'enumerable': true,
        'value': _0x5e65e1
      });
    } : function (_0x37753f, _0x236df4) {
      _0x37753f["default"] = _0x236df4;
    });
    var _0x27cf3f = _0x4a337a && _0x4a337a.__importStar || function (_0x1457ef) {
      if (_0x1457ef && _0x1457ef.__esModule) {
        return _0x1457ef;
      }
      var _0x11f91e = {};
      if (_0x1457ef != null) {
        for (var _0x1a66ac in _0x1457ef) if (_0x1a66ac !== "default" && Object.prototype.hasOwnProperty.call(_0x1457ef, _0x1a66ac)) {
          _0x9cac4b(_0x11f91e, _0x1457ef, _0x1a66ac);
        }
      }
      _0xbf8a8b(_0x11f91e, _0x1457ef);
      return _0x11f91e;
    };
    var _0x396da0 = _0x4a337a && _0x4a337a.__exportStar || function (_0x5031dc, _0x91cd0e) {
      for (var _0x5e487e in _0x5031dc) if (_0x5e487e !== "default" && !Object.prototype.hasOwnProperty.call(_0x91cd0e, _0x5e487e)) {
        _0x9cac4b(_0x91cd0e, _0x5031dc, _0x5e487e);
      }
    };
    Object.defineProperty(_0x4a337a, "__esModule", {
      'value': true
    });
    _0x4a337a.Agent = undefined;
    var _0x3ec49 = _0x27cf3f(e("net"));
    var _0x1c2700 = _0x27cf3f(e('http'));
    var _0x4e063a = e("https");
    _0x396da0(Fo(), _0x4a337a);
    var _0x3cf2df = Symbol("AgentBaseInternalState");
    class _0x2ebe65 extends _0x1c2700.Agent {
      constructor(_0x5c71b6) {
        super(_0x5c71b6);
        this[_0x3cf2df] = {};
      }
      ['isSecureEndpoint'](_0x3bcbc1) {
        if (_0x3bcbc1) {
          if (typeof _0x3bcbc1.secureEndpoint === 'boolean') {
            return _0x3bcbc1.secureEndpoint;
          }
          if (typeof _0x3bcbc1.protocol === 'string') {
            return _0x3bcbc1.protocol === "https:";
          }
        }
        let {
          stack: _0x5e0c2c
        } = Error();
        if (typeof _0x5e0c2c !== "string") {
          return false;
        }
        return _0x5e0c2c.split("\n").some(_0x482ee6 => _0x482ee6.indexOf("(https.js:") !== -0x1 || _0x482ee6.indexOf("node:https:") !== -0x1);
      }
      ["incrementSockets"](_0x47af1c) {
        if (this.maxSockets === Infinity && this.maxTotalSockets === Infinity) {
          return null;
        }
        if (!this.sockets[_0x47af1c]) {
          this.sockets[_0x47af1c] = [];
        }
        let _0x223d8d = new _0x3ec49.Socket({
          'writable': false
        });
        this.sockets[_0x47af1c].push(_0x223d8d);
        this.totalSocketCount++;
        return _0x223d8d;
      }
      ["decrementSockets"](_0x516402, _0x3b93c0) {
        if (!this.sockets[_0x516402] || _0x3b93c0 === null) {
          return;
        }
        let _0x2c6bf4 = this.sockets[_0x516402];
        let _0x4b52d3 = _0x2c6bf4.indexOf(_0x3b93c0);
        if (_0x4b52d3 !== -0x1) {
          _0x2c6bf4.splice(_0x4b52d3, 0x1);
          this.totalSocketCount--;
          if (_0x2c6bf4.length === 0x0) {
            delete this.sockets[_0x516402];
          }
        }
      }
      ["getName"](_0x1686e3) {
        if (this.isSecureEndpoint(_0x1686e3)) {
          return _0x4e063a.Agent.prototype.getName.call(this, _0x1686e3);
        }
        return super.getName(_0x1686e3);
      }
      ["createSocket"](_0x37aea4, _0xac9ea4, _0xc38160) {
        let _0xdf0598 = {
          ..._0xac9ea4,
          'secureEndpoint': this.isSecureEndpoint(_0xac9ea4)
        };
        let _0x40cf2d = this.getName(_0xdf0598);
        let _0xb36f50 = this.incrementSockets(_0x40cf2d);
        Promise.resolve().then(() => this.connect(_0x37aea4, _0xdf0598)).then(_0x53f917 => {
          this.decrementSockets(_0x40cf2d, _0xb36f50);
          if (_0x53f917 instanceof _0x1c2700.Agent) {
            try {
              return _0x53f917.addRequest(_0x37aea4, _0xdf0598);
            } catch (_0x2de5cf) {
              return _0xc38160(_0x2de5cf);
            }
          }
          this[_0x3cf2df].currentSocket = _0x53f917;
          super.createSocket(_0x37aea4, _0xac9ea4, _0xc38160);
        }, _0x29d865 => {
          this.decrementSockets(_0x40cf2d, _0xb36f50);
          _0xc38160(_0x29d865);
        });
      }
      ["createConnection"]() {
        let _0x4d5326 = this[_0x3cf2df].currentSocket;
        this[_0x3cf2df].currentSocket = undefined;
        if (!_0x4d5326) {
          throw Error("No socket was returned in the `connect()` function");
        }
        return _0x4d5326;
      }
      get ['defaultPort']() {
        return this[_0x3cf2df].defaultPort ?? (this.protocol === "https:" ? 0x1bb : 0x50);
      }
      set ["defaultPort"](_0x2e2f87) {
        if (this[_0x3cf2df]) {
          this[_0x3cf2df].defaultPort = _0x2e2f87;
        }
      }
      get ["protocol"]() {
        return this[_0x3cf2df].protocol ?? (this.isSecureEndpoint() ? "https:" : 'http:');
      }
      set ['protocol'](_0x333785) {
        if (this[_0x3cf2df]) {
          this[_0x3cf2df].protocol = _0x333785;
        }
      }
    }
    _0x4a337a.Agent = _0x2ebe65;
  });
  var Lo = y(_0x391d15 => {
    var _0x38ed69 = _0x391d15 && _0x391d15.__importDefault || function (_0x5d68af) {
      return _0x5d68af && _0x5d68af.__esModule ? _0x5d68af : {
        'default': _0x5d68af
      };
    };
    Object.defineProperty(_0x391d15, "__esModule", {
      'value': true
    });
    _0x391d15.parseProxyResponse = undefined;
    var _0x232115 = _0x38ed69(bN());
    0x0;
    var _0x22ad15 = _0x232115["default"]("https-proxy-agent:parse-proxy-response");
    function _0x34c916(_0x520043) {
      return new Promise((_0x56bdd8, _0x5b9b7c) => {
        let _0x4b7739 = 0x0;
        let _0x41d5f0 = [];
        function _0xc5ed9c() {
          let _0x2bdf81 = _0x520043.read();
          if (_0x2bdf81) {
            _0x119969(_0x2bdf81);
          } else {
            _0x520043.once("readable", _0xc5ed9c);
          }
        }
        function _0x590ed3() {
          _0x520043.removeListener("end", _0x29eac5);
          _0x520043.removeListener("error", _0x356af3);
          _0x520043.removeListener("readable", _0xc5ed9c);
        }
        function _0x29eac5() {
          _0x590ed3();
          _0x22ad15("onend");
          _0x5b9b7c(Error("Proxy connection ended before receiving CONNECT response"));
        }
        function _0x356af3(_0x4efa4a) {
          _0x590ed3();
          _0x22ad15("onerror %o", _0x4efa4a);
          _0x5b9b7c(_0x4efa4a);
        }
        function _0x119969(_0x5c3b99) {
          _0x41d5f0.push(_0x5c3b99);
          _0x4b7739 += _0x5c3b99.length;
          let _0x2297ce = Buffer.concat(_0x41d5f0, _0x4b7739);
          let _0x2ea6cf = _0x2297ce.indexOf("\r\n\r\n");
          if (_0x2ea6cf === -0x1) {
            _0x22ad15("have not received end of HTTP headers yet...");
            _0xc5ed9c();
            return;
          }
          let _0x5161b4 = _0x2297ce.slice(0x0, _0x2ea6cf).toString("ascii").split("\r\n");
          let _0x789e0a = _0x5161b4.shift();
          if (!_0x789e0a) {
            _0x520043.destroy();
            return _0x5b9b7c(Error("No header received from proxy CONNECT response"));
          }
          let _0x18057a = _0x789e0a.split(" ");
          let _0x4f366b = +_0x18057a[0x1];
          let _0x4c203e = _0x18057a.slice(0x2).join(" ");
          let _0x316c9b = {};
          for (let _0x58ddd8 of _0x5161b4) {
            if (!_0x58ddd8) {
              continue;
            }
            let _0x48e64c = _0x58ddd8.indexOf(':');
            if (_0x48e64c === -0x1) {
              _0x520043.destroy();
              return _0x5b9b7c(Error("Invalid header from proxy CONNECT response: \"" + _0x58ddd8 + "\""));
            }
            let _0x8da4a3 = _0x58ddd8.slice(0x0, _0x48e64c).toLowerCase();
            let _0x6e1a = _0x58ddd8.slice(_0x48e64c + 0x1).trimStart();
            let _0x157526 = _0x316c9b[_0x8da4a3];
            if (typeof _0x157526 === 'string') {
              _0x316c9b[_0x8da4a3] = [_0x157526, _0x6e1a];
            } else {
              if (Array.isArray(_0x157526)) {
                _0x157526.push(_0x6e1a);
              } else {
                _0x316c9b[_0x8da4a3] = _0x6e1a;
              }
            }
          }
          _0x22ad15("got proxy server response: %o %o", _0x789e0a, _0x316c9b);
          _0x590ed3();
          _0x56bdd8({
            'connect': {
              'statusCode': _0x4f366b,
              'statusText': _0x4c203e,
              'headers': _0x316c9b
            },
            'buffered': _0x2297ce
          });
        }
        _0x520043.on("error", _0x356af3);
        _0x520043.on("end", _0x29eac5);
        _0xc5ed9c();
      });
    }
    _0x391d15.parseProxyResponse = _0x34c916;
  });
  var HS = y(_0x1bf826 => {
    var _0x15ba26 = _0x1bf826 && _0x1bf826.__createBinding || (Object.create ? function (_0x1485f7, _0x18009e, _0x2a13ad, _0x2d725f) {
      if (_0x2d725f === undefined) {
        _0x2d725f = _0x2a13ad;
      }
      var _0x4d69c9 = Object.getOwnPropertyDescriptor(_0x18009e, _0x2a13ad);
      if (!_0x4d69c9 || ("get" in _0x4d69c9 ? !_0x18009e.__esModule : _0x4d69c9.writable || _0x4d69c9.configurable)) {
        _0x4d69c9 = {
          'enumerable': true,
          'get': function () {
            return _0x18009e[_0x2a13ad];
          }
        };
      }
      Object.defineProperty(_0x1485f7, _0x2d725f, _0x4d69c9);
    } : function (_0x3cf1bb, _0x3daf26, _0x2d8f75, _0x49056e) {
      if (_0x49056e === undefined) {
        _0x49056e = _0x2d8f75;
      }
      _0x3cf1bb[_0x49056e] = _0x3daf26[_0x2d8f75];
    });
    var _0x6284f5 = _0x1bf826 && _0x1bf826.__setModuleDefault || (Object.create ? function (_0x5ac072, _0x2052a1) {
      Object.defineProperty(_0x5ac072, "default", {
        'enumerable': true,
        'value': _0x2052a1
      });
    } : function (_0x5a327e, _0x5d4e55) {
      _0x5a327e["default"] = _0x5d4e55;
    });
    var _0x4d472 = _0x1bf826 && _0x1bf826.__importStar || function (_0x2fbb9b) {
      if (_0x2fbb9b && _0x2fbb9b.__esModule) {
        return _0x2fbb9b;
      }
      var _0x2ea781 = {};
      if (_0x2fbb9b != null) {
        for (var _0x234b5c in _0x2fbb9b) if (_0x234b5c !== "default" && Object.prototype.hasOwnProperty.call(_0x2fbb9b, _0x234b5c)) {
          _0x15ba26(_0x2ea781, _0x2fbb9b, _0x234b5c);
        }
      }
      _0x6284f5(_0x2ea781, _0x2fbb9b);
      return _0x2ea781;
    };
    var _0x399db2 = _0x1bf826 && _0x1bf826.__importDefault || function (_0x5e0415) {
      return _0x5e0415 && _0x5e0415.__esModule ? _0x5e0415 : {
        'default': _0x5e0415
      };
    };
    Object.defineProperty(_0x1bf826, "__esModule", {
      'value': true
    });
    _0x1bf826.HttpsProxyAgent = undefined;
    var _0x569350 = _0x4d472(e("net"));
    var _0x25475c = _0x4d472(e("tls"));
    var _0x442e3a = _0x399db2(e('assert'));
    var _0x153189 = _0x399db2(bN());
    var _0x2ac385 = hS();
    var _0x298b19 = e("url");
    var _0x2e66aa = Lo();
    0x0;
    var _0x2fb2fa = _0x153189["default"]("https-proxy-agent");
    var _0x2d236d = _0x27577c => {
      if (_0x27577c.servername === undefined && _0x27577c.host && !_0x569350.isIP(_0x27577c.host)) {
        return {
          ..._0x27577c,
          'servername': _0x27577c.host
        };
      }
      return _0x27577c;
    };
    class _0x2a7b70 extends _0x2ac385.Agent {
      constructor(_0x112d21, _0x14d7e8) {
        super(_0x14d7e8);
        this.options = {
          'path': undefined
        };
        this.proxy = typeof _0x112d21 === "string" ? new _0x298b19.URL(_0x112d21) : _0x112d21;
        this.proxyHeaders = _0x14d7e8?.["headers"] ?? {};
        _0x2fb2fa("Creating new HttpsProxyAgent instance: %o", this.proxy.href);
        let _0xf36e87 = (this.proxy.hostname || this.proxy.host).replace(/^\[|\]$/g, '');
        let _0x297e1c = this.proxy.port ? parseInt(this.proxy.port, 0xa) : this.proxy.protocol === "https:" ? 0x1bb : 0x50;
        this.connectOpts = {
          'ALPNProtocols': ["http/1.1"],
          ...(_0x14d7e8 ? _0x47a233(_0x14d7e8, "headers") : null),
          'host': _0xf36e87,
          'port': _0x297e1c
        };
      }
      async ['connect'](_0x495e65, _0x5b2eba) {
        let {
          proxy: _0x3f0b73
        } = this;
        if (!_0x5b2eba.host) {
          throw TypeError("No \"host\" provided");
        }
        let _0xfba5bf;
        if (_0x3f0b73.protocol === 'https:') {
          _0x2fb2fa("Creating `tls.Socket`: %o", this.connectOpts);
          _0xfba5bf = _0x25475c.connect(_0x2d236d(this.connectOpts));
        } else {
          _0x2fb2fa("Creating `net.Socket`: %o", this.connectOpts);
          _0xfba5bf = _0x569350.connect(this.connectOpts);
        }
        let _0xedb6f0 = typeof this.proxyHeaders === "function" ? this.proxyHeaders() : {
          ...this.proxyHeaders
        };
        let _0x1092c2 = _0x569350.isIPv6(_0x5b2eba.host) ? '[' + _0x5b2eba.host + ']' : _0x5b2eba.host;
        let _0x1d5e57 = "CONNECT " + _0x1092c2 + ':' + _0x5b2eba.port + " HTTP/1.1\r\n";
        if (_0x3f0b73.username || _0x3f0b73.password) {
          let _0x337bcb = decodeURIComponent(_0x3f0b73.username) + ':' + decodeURIComponent(_0x3f0b73.password);
          _0xedb6f0["Proxy-Authorization"] = "Basic " + Buffer.from(_0x337bcb).toString("base64");
        }
        _0xedb6f0.Host = _0x1092c2 + ':' + _0x5b2eba.port;
        if (!_0xedb6f0["Proxy-Connection"]) {
          _0xedb6f0['Proxy-Connection'] = this.keepAlive ? "Keep-Alive" : 'close';
        }
        for (let _0x8f23f5 of Object.keys(_0xedb6f0)) _0x1d5e57 += _0x8f23f5 + ": " + _0xedb6f0[_0x8f23f5] + "\r\n";
        0x0;
        let _0x28fa60 = _0x2e66aa.parseProxyResponse(_0xfba5bf);
        _0xfba5bf.write(_0x1d5e57 + "\r\n");
        let {
          connect: _0x324abb,
          buffered: _0x35e1fe
        } = await _0x28fa60;
        _0x495e65.emit("proxyConnect", _0x324abb);
        this.emit("proxyConnect", _0x324abb, _0x495e65);
        if (_0x324abb.statusCode === 0xc8) {
          _0x495e65.once('socket', _0x47a0a3);
          if (_0x5b2eba.secureEndpoint) {
            _0x2fb2fa("Upgrading socket connection to TLS");
            return _0x25475c.connect({
              ..._0x47a233(_0x2d236d(_0x5b2eba), 'host', "path", "port"),
              'socket': _0xfba5bf
            });
          }
          return _0xfba5bf;
        }
        _0xfba5bf.destroy();
        let _0x4cf7c1 = new _0x569350.Socket({
          'writable': false
        });
        _0x4cf7c1.readable = true;
        _0x495e65.once("socket", _0x48f361 => {
          _0x2fb2fa("Replaying proxy buffer for failed request");
          0x0;
          _0x442e3a["default"](_0x48f361.listenerCount("data") > 0x0);
          _0x48f361.push(_0x35e1fe);
          _0x48f361.push(null);
        });
        return _0x4cf7c1;
      }
    }
    _0x2a7b70.protocols = ["http", "https"];
    _0x1bf826.HttpsProxyAgent = _0x2a7b70;
    function _0x47a0a3(_0x424ae8) {
      _0x424ae8.resume();
    }
    function _0x47a233(_0x2afcb8, ..._0x3c3cbf) {
      let _0x2b59d6 = {};
      let _0x581083;
      for (_0x581083 in _0x2afcb8) if (!_0x3c3cbf.includes(_0x581083)) {
        _0x2b59d6[_0x581083] = _0x2afcb8[_0x581083];
      }
      return _0x2b59d6;
    }
  });
  var yo = y(_0x25bcf5 => {
    var _0x56ba75 = _0x25bcf5 && _0x25bcf5.__importDefault || function (_0x654f) {
      return _0x654f && _0x654f.__esModule ? _0x654f : {
        'default': _0x654f
      };
    };
    Object.defineProperty(_0x25bcf5, "__esModule", {
      'value': true
    });
    _0x25bcf5.Gaxios = undefined;
    var _0x2d6632 = _0x56ba75(RN());
    var _0x191321 = e("https");
    var _0x1bf114 = DS();
    var _0x547fe0 = em();
    var _0x21c289 = e('stream');
    var _0x425b19 = WS();
    var _0x2c2e09 = async () => globalThis.crypto?.["randomUUID"]() || (await import("crypto")).randomUUID();
    class _0x433930 {
      ['agentCache'] = new Map();
      ["defaults"];
      ["interceptors"];
      constructor(_0x164823) {
        this.defaults = _0x164823 || {};
        this.interceptors = {
          'request': new _0x425b19.GaxiosInterceptorManager(),
          'response': new _0x425b19.GaxiosInterceptorManager()
        };
      }
      ['fetch'](..._0x17cd75) {
        let _0x17e572 = _0x17cd75[0x0];
        let _0x1d2055 = _0x17cd75[0x1];
        let _0x11aa01 = undefined;
        let _0x3d023a = new Headers();
        if (typeof _0x17e572 === 'string') {
          _0x11aa01 = new URL(_0x17e572);
        } else {
          if (_0x17e572 instanceof URL) {
            _0x11aa01 = _0x17e572;
          } else {
            if (_0x17e572 && _0x17e572.url) {
              _0x11aa01 = new URL(_0x17e572.url);
            }
          }
        }
        if (_0x17e572 && typeof _0x17e572 === "object" && "headers" in _0x17e572) {
          _0x433930.mergeHeaders(_0x3d023a, _0x17e572.headers);
        }
        if (_0x1d2055) {
          _0x433930.mergeHeaders(_0x3d023a, new Headers(_0x1d2055.headers));
        }
        if (typeof _0x17e572 === "object" && !(_0x17e572 instanceof URL)) {
          return this.request({
            ..._0x1d2055,
            ..._0x17e572,
            'headers': _0x3d023a,
            'url': _0x11aa01
          });
        } else {
          return this.request({
            ..._0x1d2055,
            'headers': _0x3d023a,
            'url': _0x11aa01
          });
        }
      }
      async ["request"](_0x3c9934 = {}) {
        let _0x351e7e = await this.#Q(_0x3c9934);
        _0x351e7e = await this.#f(_0x351e7e);
        return this.#J(this._request(_0x351e7e));
      }
      async ["_defaultAdapter"](_0x24b70d) {
        let _0x2a5708 = _0x24b70d.fetchImplementation || this.defaults.fetchImplementation || (await _0x433930.#D());
        let _0x3268f8 = {
          ..._0x24b70d
        };
        delete _0x3268f8.data;
        let _0xb8013e = await _0x2a5708(_0x24b70d.url, _0x3268f8);
        let _0xae443 = await this.getResponseData(_0x24b70d, _0xb8013e);
        if (!Object.getOwnPropertyDescriptor(_0xb8013e, "data")?.['configurable']) {
          Object.defineProperties(_0xb8013e, {
            'data': {
              'configurable': true,
              'writable': true,
              'enumerable': true,
              'value': _0xae443
            }
          });
        }
        return Object.assign(_0xb8013e, {
          'config': _0x24b70d,
          'data': _0xae443
        });
      }
      async ["_request"](_0x22e39d) {
        try {
          let _0xe1ff5a;
          if (_0x22e39d.adapter) {
            _0xe1ff5a = await _0x22e39d.adapter(_0x22e39d, this._defaultAdapter.bind(this));
          } else {
            _0xe1ff5a = await this._defaultAdapter(_0x22e39d);
          }
          if (!_0x22e39d.validateStatus(_0xe1ff5a.status)) {
            if (_0x22e39d.responseType === 'stream') {
              let _0x405f30 = [];
              for await (let _0x2340eb of _0xe1ff5a.data) _0x405f30.push(_0x2340eb);
              _0xe1ff5a.data = _0x405f30.toString();
            }
            let _0x4ff4ba = _0x1bf114.GaxiosError.extractAPIErrorFromResponse(_0xe1ff5a, "Request failed with status code " + _0xe1ff5a.status);
            throw new _0x1bf114.GaxiosError(_0x4ff4ba?.["message"], _0x22e39d, _0xe1ff5a, _0x4ff4ba);
          }
          return _0xe1ff5a;
        } catch (_0x2c5f40) {
          let _0x78b202;
          if (_0x2c5f40 instanceof _0x1bf114.GaxiosError) {
            _0x78b202 = _0x2c5f40;
          } else {
            if (_0x2c5f40 instanceof Error) {
              _0x78b202 = new _0x1bf114.GaxiosError(_0x2c5f40.message, _0x22e39d, undefined, _0x2c5f40);
            } else {
              _0x78b202 = new _0x1bf114.GaxiosError("Unexpected Gaxios Error", _0x22e39d, undefined, _0x2c5f40);
            }
          }
          0x0;
          let {
            shouldRetry: _0x3f6cb6,
            config: _0x3d05c4
          } = await _0x547fe0.getRetryConfig(_0x78b202);
          if (_0x3f6cb6 && _0x3d05c4) {
            _0x78b202.config.retryConfig.currentRetryAttempt = _0x3d05c4.retryConfig.currentRetryAttempt;
            _0x22e39d.retryConfig = _0x78b202.config?.["retryConfig"];
            this.#Z(_0x22e39d);
            return this._request(_0x22e39d);
          }
          if (_0x22e39d.errorRedactor) {
            _0x22e39d.errorRedactor(_0x78b202);
          }
          throw _0x78b202;
        }
      }
      async ["getResponseData"](_0x11e530, _0x50ea04) {
        if (_0x50ea04.status === 0xcc) {
          return '';
        }
        if (_0x11e530.maxContentLength && _0x50ea04.headers.has("content-length") && _0x11e530.maxContentLength < Number.parseInt(_0x50ea04.headers?.['get']("content-length") || '')) {
          throw new _0x1bf114.GaxiosError("Response's `Content-Length` is over the limit.", _0x11e530, Object.assign(_0x50ea04, {
            'config': _0x11e530
          }));
        }
        switch (_0x11e530.responseType) {
          case 'stream':
            return _0x50ea04.body;
          case "json":
            {
              let _0x4961ad = await _0x50ea04.text();
              try {
                return JSON.parse(_0x4961ad);
              } catch {
                return _0x4961ad;
              }
            }
          case "arraybuffer":
            return _0x50ea04.arrayBuffer();
          case 'blob':
            return _0x50ea04.blob();
          case "text":
            return _0x50ea04.text();
          default:
            return this.getResponseDataFromContentType(_0x50ea04);
        }
      }
      #O(_0x55a66b, _0x1cac94 = []) {
        let _0x572645 = new URL(_0x55a66b);
        let _0x204bd3 = [..._0x1cac94];
        let _0x49cc01 = (process.env.NO_PROXY ?? process.env.no_proxy)?.['split'](',') || [];
        for (let _0x503418 of _0x49cc01) _0x204bd3.push(_0x503418.trim());
        for (let _0x3342c6 of _0x204bd3) if (_0x3342c6 instanceof RegExp) {
          if (_0x3342c6.test(_0x572645.toString())) {
            return false;
          }
        } else {
          if (_0x3342c6 instanceof URL) {
            if (_0x3342c6.origin === _0x572645.origin) {
              return false;
            }
          } else {
            if (_0x3342c6.startsWith('*.') || _0x3342c6.startsWith('.')) {
              let _0x564724 = _0x3342c6.replace(/^\*\./, '.');
              if (_0x572645.hostname.endsWith(_0x564724)) {
                return false;
              }
            } else {
              if (_0x3342c6 === _0x572645.origin || _0x3342c6 === _0x572645.hostname || _0x3342c6 === _0x572645.href) {
                return false;
              }
            }
          }
        }
        return true;
      }
      async #f(_0x4c68ba) {
        let _0x4ab84b = Promise.resolve(_0x4c68ba);
        for (let _0x53dfbe of this.interceptors.request.values()) if (_0x53dfbe) {
          _0x4ab84b = _0x4ab84b.then(_0x53dfbe.resolved, _0x53dfbe.rejected);
        }
        return _0x4ab84b;
      }
      async #J(_0x3bdf51) {
        let _0x5718c0 = Promise.resolve(_0x3bdf51);
        for (let _0xc5f401 of this.interceptors.response.values()) if (_0xc5f401) {
          _0x5718c0 = _0x5718c0.then(_0xc5f401.resolved, _0xc5f401.rejected);
        }
        return _0x5718c0;
      }
      async #Q(_0x5bdde6) {
        let _0x324b7d = new Headers(this.defaults.headers);
        _0x433930.mergeHeaders(_0x324b7d, _0x5bdde6.headers);
        0x0;
        let _0x272147 = _0x2d6632['default'](true, {}, this.defaults, _0x5bdde6);
        if (!_0x272147.url) {
          throw Error("URL is required.");
        }
        if (_0x272147.baseURL) {
          _0x272147.url = new URL(_0x272147.url, _0x272147.baseURL);
        }
        _0x272147.url = new URL(_0x272147.url);
        if (_0x272147.params) {
          if (_0x272147.paramsSerializer) {
            let _0x2fbf57 = _0x272147.paramsSerializer(_0x272147.params);
            if (_0x2fbf57.startsWith('?')) {
              _0x2fbf57 = _0x2fbf57.slice(0x1);
            }
            let _0x53288b = _0x272147.url.toString().includes('?') ? '&' : '?';
            _0x272147.url = _0x272147.url + _0x53288b + _0x2fbf57;
          } else {
            let _0x28cf67 = _0x272147.url instanceof URL ? _0x272147.url : new URL(_0x272147.url);
            for (let [_0x51e156, _0x4003b6] of new URLSearchParams(_0x272147.params)) _0x28cf67.searchParams.append(_0x51e156, _0x4003b6);
            _0x272147.url = _0x28cf67;
          }
        }
        if (typeof _0x5bdde6.maxContentLength === 'number') {
          _0x272147.size = _0x5bdde6.maxContentLength;
        }
        if (typeof _0x5bdde6.maxRedirects === 'number') {
          _0x272147.follow = _0x5bdde6.maxRedirects;
        }
        let _0x26f65d = typeof _0x272147.data === 'string' || _0x272147.data instanceof ArrayBuffer || _0x272147.data instanceof Blob || globalThis.File && _0x272147.data instanceof File || _0x272147.data instanceof FormData || _0x272147.data instanceof _0x21c289.Readable || _0x272147.data instanceof ReadableStream || _0x272147.data instanceof String || _0x272147.data instanceof URLSearchParams || ArrayBuffer.isView(_0x272147.data) || ["Blob", 'File', "FormData"].includes(_0x272147.data?.["constructor"]?.["name"] || '');
        if (_0x272147.multipart?.['length']) {
          let _0x483e2e = await _0x2c2e09();
          _0x324b7d.set("content-type", "multipart/related; boundary=" + _0x483e2e);
          _0x272147.body = _0x21c289.Readable.from(this.getMultipartRequest(_0x272147.multipart, _0x483e2e));
        } else {
          if (_0x26f65d) {
            _0x272147.body = _0x272147.data;
          } else {
            if (typeof _0x272147.data === "object") {
              if (_0x324b7d.get('Content-Type') === "application/x-www-form-urlencoded") {
                _0x272147.body = _0x272147.paramsSerializer ? _0x272147.paramsSerializer(_0x272147.data) : new URLSearchParams(_0x272147.data);
              } else {
                if (!_0x324b7d.has("content-type")) {
                  _0x324b7d.set("content-type", "application/json");
                }
                _0x272147.body = JSON.stringify(_0x272147.data);
              }
            } else {
              if (_0x272147.data) {
                _0x272147.body = _0x272147.data;
              }
            }
          }
        }
        _0x272147.validateStatus = _0x272147.validateStatus || this.validateStatus;
        _0x272147.responseType = _0x272147.responseType || 'unknown';
        if (!_0x324b7d.has("accept") && _0x272147.responseType === "json") {
          _0x324b7d.set("accept", "application/json");
        }
        let _0x7d322c = _0x272147.proxy || process?.["env"]?.['HTTPS_PROXY'] || process?.["env"]?.["https_proxy"] || process?.["env"]?.['HTTP_PROXY'] || process?.["env"]?.["http_proxy"];
        if (_0x272147.agent) {
          ;
        } else {
          if (_0x7d322c && this.#O(_0x272147.url, _0x272147.noProxy)) {
            let _0x547a87 = await _0x433930.#X();
            if (this.agentCache.has(_0x7d322c)) {
              _0x272147.agent = this.agentCache.get(_0x7d322c);
            } else {
              _0x272147.agent = new _0x547a87(_0x7d322c, {
                'cert': _0x272147.cert,
                'key': _0x272147.key
              });
              this.agentCache.set(_0x7d322c, _0x272147.agent);
            }
          } else {
            if (_0x272147.cert && _0x272147.key) {
              if (this.agentCache.has(_0x272147.key)) {
                _0x272147.agent = this.agentCache.get(_0x272147.key);
              } else {
                _0x272147.agent = new _0x191321.Agent({
                  'cert': _0x272147.cert,
                  'key': _0x272147.key
                });
                this.agentCache.set(_0x272147.key, _0x272147.agent);
              }
            }
          }
        }
        if (typeof _0x272147.errorRedactor !== 'function' && _0x272147.errorRedactor !== false) {
          _0x272147.errorRedactor = _0x1bf114.defaultErrorRedactor;
        }
        if (_0x272147.body && !("duplex" in _0x272147)) {
          _0x272147.duplex = "half";
        }
        this.#Z(_0x272147);
        return Object.assign(_0x272147, {
          'headers': _0x324b7d,
          'url': _0x272147.url instanceof URL ? _0x272147.url : new URL(_0x272147.url)
        });
      }
      #Z(_0x25a358) {
        if (_0x25a358.timeout) {
          let _0x440d88 = AbortSignal.timeout(_0x25a358.timeout);
          if (_0x25a358.signal && !_0x25a358.signal.aborted) {
            _0x25a358.signal = AbortSignal.any([_0x25a358.signal, _0x440d88]);
          } else {
            _0x25a358.signal = _0x440d88;
          }
        }
      }
      ['validateStatus'](_0x4d6586) {
        return _0x4d6586 >= 0xc8 && _0x4d6586 < 0x12c;
      }
      async ["getResponseDataFromContentType"](_0x133609) {
        let _0x1b3a86 = _0x133609.headers.get('Content-Type');
        if (_0x1b3a86 === null) {
          return _0x133609.text();
        }
        _0x1b3a86 = _0x1b3a86.toLowerCase();
        if (_0x1b3a86.includes("application/json")) {
          let _0x9090a = await _0x133609.text();
          try {
            _0x9090a = JSON.parse(_0x9090a);
          } catch {}
          return _0x9090a;
        } else {
          if (_0x1b3a86.match(/^text\//)) {
            return _0x133609.text();
          } else {
            return _0x133609.blob();
          }
        }
      }
      async *['getMultipartRequest'](_0x35e364, _0x188658) {
        let _0x2206ab = '--' + _0x188658 + '--';
        for (let _0x108cf8 of _0x35e364) {
          let _0x2bd6e1 = _0x108cf8.headers.get('Content-Type') || 'application/octet-stream';
          yield '--' + _0x188658 + "\r\nContent-Type: " + _0x2bd6e1 + "\r\n\r\n";
          if (typeof _0x108cf8.content === "string") {
            yield _0x108cf8.content;
          } else {
            yield* _0x108cf8.content;
          }
          yield "\r\n";
        }
        yield _0x2206ab;
      }
      static #Y;
      static #G;
      static async #X() {
        this.#Y ||= (await Promise.resolve().then(() => a(HS()))).HttpsProxyAgent;
        return this.#Y;
      }
      static async #D() {
        let _0xb9e0b1 = typeof window < 'u' && !!window;
        this.#G ||= _0xb9e0b1 ? window.fetch : (await import("node-fetch"))["default"];
        return this.#G;
      }
      static ['mergeHeaders'](_0x56f6de, ..._0x3949ab) {
        _0x56f6de = _0x56f6de instanceof Headers ? _0x56f6de : new Headers(_0x56f6de);
        for (let _0x4025f3 of _0x3949ab) (_0x4025f3 instanceof Headers ? _0x4025f3 : new Headers(_0x4025f3)).forEach((_0x400740, _0x35dac7) => {
          if (_0x35dac7 === 'set-cookie') {
            _0x56f6de.append(_0x35dac7, _0x400740);
          } else {
            _0x56f6de.set(_0x35dac7, _0x400740);
          }
        });
        return _0x56f6de;
      }
    }
    _0x25bcf5.Gaxios = _0x433930;
    _0x433930;
  });
  var E3 = y(_0x430e14 => {
    var _0x2ccdbc = _0x430e14 && _0x430e14.__createBinding || (Object.create ? function (_0xbf3f9, _0x4fd4b6, _0x4f17ce, _0x1c10a) {
      if (_0x1c10a === undefined) {
        _0x1c10a = _0x4f17ce;
      }
      var _0x91844 = Object.getOwnPropertyDescriptor(_0x4fd4b6, _0x4f17ce);
      if (!_0x91844 || ('get' in _0x91844 ? !_0x4fd4b6.__esModule : _0x91844.writable || _0x91844.configurable)) {
        _0x91844 = {
          'enumerable': true,
          'get': function () {
            return _0x4fd4b6[_0x4f17ce];
          }
        };
      }
      Object.defineProperty(_0xbf3f9, _0x1c10a, _0x91844);
    } : function (_0x1363ea, _0x555def, _0x1ff6c6, _0x10bae0) {
      if (_0x10bae0 === undefined) {
        _0x10bae0 = _0x1ff6c6;
      }
      _0x1363ea[_0x10bae0] = _0x555def[_0x1ff6c6];
    });
    var _0x1233bb = _0x430e14 && _0x430e14.__exportStar || function (_0x20e58e, _0x4a4f43) {
      for (var _0x43b780 in _0x20e58e) if (_0x43b780 !== "default" && !Object.prototype.hasOwnProperty.call(_0x4a4f43, _0x43b780)) {
        _0x2ccdbc(_0x4a4f43, _0x20e58e, _0x43b780);
      }
    };
    Object.defineProperty(_0x430e14, "__esModule", {
      'value': true
    });
    _0x430e14.instance = _0x430e14.Gaxios = _0x430e14.GaxiosError = undefined;
    _0x430e14.request = _0x320bbb;
    var _0x2617b7 = yo();
    Object.defineProperty(_0x430e14, "Gaxios", {
      'enumerable': true,
      'get': function () {
        return _0x2617b7.Gaxios;
      }
    });
    var _0x2fe646 = DS();
    Object.defineProperty(_0x430e14, "GaxiosError", {
      'enumerable': true,
      'get': function () {
        return _0x2fe646.GaxiosError;
      }
    });
    _0x1233bb(WS(), _0x430e14);
    _0x430e14.instance = new _0x2617b7.Gaxios();
    async function _0x320bbb(_0x26de27) {
      return _0x430e14.instance.request(_0x26de27);
    }
  });
  var AS = y((_0x5099bb, _0x46ab5f) => {
    (function (_0x34049f) {
      var _0x1cab43;
      var _0x508b6b = /^-?(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?$/i;
      var _0x2dcea8 = Math.ceil;
      var _0x1df4d6 = Math.floor;
      var _0x5afd57 = [0x1, 0xa, 0x64, 0x3e8, 0x2710, 0x186a0, 0xf4240, 0x989680, 0x5f5e100, 0x3b9aca00, 0x2540be400, 0x174876e800, 0xe8d4a51000, 0x9184e72a000];
      function _0x5fc2c9(_0x5a2875) {
        var _0x55b9ab;
        var _0x55b462;
        var _0x3f388e;
        var _0x4db8ff = _0x4d2989.prototype = {
          'constructor': _0x4d2989,
          'toString': null,
          'valueOf': null
        };
        var _0x36383b = new _0x4d2989(0x1);
        var _0x5b9ac3 = 0x14;
        var _0x485e09 = 0x4;
        var _0x3eb3e3 = -0x7;
        var _0x3993f = 0x15;
        var _0x588b9f = -0x989680;
        var _0x36a387 = 0x989680;
        var _0x46f735 = false;
        var _0x4bcff3 = 0x1;
        var _0x15fc79 = 0x0;
        var _0x2c96dc = {
          'prefix': '',
          'groupSize': 0x3,
          'secondaryGroupSize': 0x0,
          'groupSeparator': ',',
          'decimalSeparator': '.',
          'fractionGroupSize': 0x0,
          'fractionGroupSeparator': "\xA0",
          'suffix': ''
        };
        var _0x1f3459 = "0123456789abcdefghijklmnopqrstuvwxyz";
        var _0x3dc1ca = true;
        function _0x4d2989(_0x3b3cfe, _0x4f848e) {
          var _0x2a8ce8;
          var _0x525a99;
          var _0x2a3e2e;
          var _0x4d3950;
          var _0x216a7b;
          var _0x7a401;
          var _0x50d001;
          var _0x57ee9f;
          var _0x2fb27c = this;
          if (!(_0x2fb27c instanceof _0x4d2989)) {
            return new _0x4d2989(_0x3b3cfe, _0x4f848e);
          }
          if (_0x4f848e == null) {
            if (_0x3b3cfe && _0x3b3cfe._isBigNumber === true) {
              _0x2fb27c.s = _0x3b3cfe.s;
              if (!_0x3b3cfe.c || _0x3b3cfe.e > _0x36a387) {
                _0x2fb27c.c = _0x2fb27c.e = null;
              } else {
                if (_0x3b3cfe.e < _0x588b9f) {
                  _0x2fb27c.c = [_0x2fb27c.e = 0x0];
                } else {
                  _0x2fb27c.e = _0x3b3cfe.e;
                  _0x2fb27c.c = _0x3b3cfe.c.slice();
                }
              }
              return;
            }
            if ((_0x7a401 = typeof _0x3b3cfe == "number") && _0x3b3cfe * 0x0 == 0x0) {
              _0x2fb27c.s = 0x1 / _0x3b3cfe < 0x0 ? (_0x3b3cfe = -_0x3b3cfe, -0x1) : 0x1;
              if (_0x3b3cfe === ~~_0x3b3cfe) {
                _0x4d3950 = 0x0;
                for (_0x216a7b = _0x3b3cfe; _0x216a7b >= 0xa; _0x216a7b /= 0xa, _0x4d3950++) {
                  ;
                }
                if (_0x4d3950 > _0x36a387) {
                  _0x2fb27c.c = _0x2fb27c.e = null;
                } else {
                  _0x2fb27c.e = _0x4d3950;
                  _0x2fb27c.c = [_0x3b3cfe];
                }
                return;
              }
              _0x57ee9f = String(_0x3b3cfe);
            } else {
              if (!_0x508b6b.test(_0x57ee9f = String(_0x3b3cfe))) {
                return _0x3f388e(_0x2fb27c, _0x57ee9f, _0x7a401);
              }
              _0x2fb27c.s = _0x57ee9f.charCodeAt(0x0) == 0x2d ? (_0x57ee9f = _0x57ee9f.slice(0x1), -0x1) : 0x1;
            }
            if ((_0x4d3950 = _0x57ee9f.indexOf('.')) > -0x1) {
              _0x57ee9f = _0x57ee9f.replace('.', '');
            }
            if ((_0x216a7b = _0x57ee9f.search(/e/i)) > 0x0) {
              if (_0x4d3950 < 0x0) {
                _0x4d3950 = _0x216a7b;
              }
              _0x4d3950 += +_0x57ee9f.slice(_0x216a7b + 0x1);
              _0x57ee9f = _0x57ee9f.substring(0x0, _0x216a7b);
            } else {
              if (_0x4d3950 < 0x0) {
                _0x4d3950 = _0x57ee9f.length;
              }
            }
          } else {
            _0x30b9f2(_0x4f848e, 0x2, _0x1f3459.length, "Base");
            if (_0x4f848e == 0xa && _0x3dc1ca) {
              _0x2fb27c = new _0x4d2989(_0x3b3cfe);
              return _0x449e5c(_0x2fb27c, _0x5b9ac3 + _0x2fb27c.e + 0x1, _0x485e09);
            }
            _0x57ee9f = String(_0x3b3cfe);
            if (_0x7a401 = typeof _0x3b3cfe == "number") {
              if (_0x3b3cfe * 0x0 != 0x0) {
                return _0x3f388e(_0x2fb27c, _0x57ee9f, _0x7a401, _0x4f848e);
              }
              _0x2fb27c.s = 0x1 / _0x3b3cfe < 0x0 ? (_0x57ee9f = _0x57ee9f.slice(0x1), -0x1) : 0x1;
              if (_0x4d2989.DEBUG && _0x57ee9f.replace(/^0\.0*|\./, '').length > 0xf) {
                throw Error("[BigNumber Error] Number primitive has more than 15 significant digits: " + _0x3b3cfe);
              }
            } else {
              _0x2fb27c.s = _0x57ee9f.charCodeAt(0x0) === 0x2d ? (_0x57ee9f = _0x57ee9f.slice(0x1), -0x1) : 0x1;
            }
            _0x2a8ce8 = _0x1f3459.slice(0x0, _0x4f848e);
            _0x4d3950 = _0x216a7b = 0x0;
            for (_0x50d001 = _0x57ee9f.length; _0x216a7b < _0x50d001; _0x216a7b++) {
              if (_0x2a8ce8.indexOf(_0x525a99 = _0x57ee9f.charAt(_0x216a7b)) < 0x0) {
                if (_0x525a99 == '.') {
                  if (_0x216a7b > _0x4d3950) {
                    _0x4d3950 = _0x50d001;
                    continue;
                  }
                } else {
                  if (!_0x2a3e2e) {
                    if (_0x57ee9f == _0x57ee9f.toUpperCase() && (_0x57ee9f = _0x57ee9f.toLowerCase()) || _0x57ee9f == _0x57ee9f.toLowerCase() && (_0x57ee9f = _0x57ee9f.toUpperCase())) {
                      _0x2a3e2e = true;
                      _0x216a7b = -0x1;
                      _0x4d3950 = 0x0;
                      continue;
                    }
                  }
                }
                return _0x3f388e(_0x2fb27c, String(_0x3b3cfe), _0x7a401, _0x4f848e);
              }
            }
            _0x7a401 = false;
            _0x57ee9f = _0x55b462(_0x57ee9f, _0x4f848e, 0xa, _0x2fb27c.s);
            if ((_0x4d3950 = _0x57ee9f.indexOf('.')) > -0x1) {
              _0x57ee9f = _0x57ee9f.replace('.', '');
            } else {
              _0x4d3950 = _0x57ee9f.length;
            }
          }
          for (_0x216a7b = 0x0; _0x57ee9f.charCodeAt(_0x216a7b) === 0x30; _0x216a7b++) {
            ;
          }
          for (_0x50d001 = _0x57ee9f.length; _0x57ee9f.charCodeAt(--_0x50d001) === 0x30;) {
            ;
          }
          if (_0x57ee9f = _0x57ee9f.slice(_0x216a7b, ++_0x50d001)) {
            _0x50d001 -= _0x216a7b;
            if (_0x7a401 && _0x4d2989.DEBUG && _0x50d001 > 0xf && (_0x3b3cfe > 0x1fffffffffffff || _0x3b3cfe !== _0x1df4d6(_0x3b3cfe))) {
              throw Error("[BigNumber Error] Number primitive has more than 15 significant digits: " + _0x2fb27c.s * _0x3b3cfe);
            }
            if ((_0x4d3950 = _0x4d3950 - _0x216a7b - 0x1) > _0x36a387) {
              _0x2fb27c.c = _0x2fb27c.e = null;
            } else {
              if (_0x4d3950 < _0x588b9f) {
                _0x2fb27c.c = [_0x2fb27c.e = 0x0];
              } else {
                _0x2fb27c.e = _0x4d3950;
                _0x2fb27c.c = [];
                _0x216a7b = (_0x4d3950 + 0x1) % 0xe;
                if (_0x4d3950 < 0x0) {
                  _0x216a7b += 0xe;
                }
                if (_0x216a7b < _0x50d001) {
                  if (_0x216a7b) {
                    _0x2fb27c.c.push(+_0x57ee9f.slice(0x0, _0x216a7b));
                  }
                  for (_0x50d001 -= 0xe; _0x216a7b < _0x50d001;) {
                    _0x2fb27c.c.push(+_0x57ee9f.slice(_0x216a7b, _0x216a7b += 0xe));
                  }
                  _0x216a7b = 0xe - (_0x57ee9f = _0x57ee9f.slice(_0x216a7b)).length;
                } else {
                  _0x216a7b -= _0x50d001;
                }
                for (; _0x216a7b--; _0x57ee9f += '0') {
                  ;
                }
                _0x2fb27c.c.push(+_0x57ee9f);
              }
            }
          } else {
            _0x2fb27c.c = [_0x2fb27c.e = 0x0];
          }
        }
        _0x4d2989.clone = _0x5fc2c9;
        _0x4d2989.ROUND_UP = 0x0;
        _0x4d2989.ROUND_DOWN = 0x1;
        _0x4d2989.ROUND_CEIL = 0x2;
        _0x4d2989.ROUND_FLOOR = 0x3;
        _0x4d2989.ROUND_HALF_UP = 0x4;
        _0x4d2989.ROUND_HALF_DOWN = 0x5;
        _0x4d2989.ROUND_HALF_EVEN = 0x6;
        _0x4d2989.ROUND_HALF_CEIL = 0x7;
        _0x4d2989.ROUND_HALF_FLOOR = 0x8;
        _0x4d2989.EUCLID = 0x9;
        _0x4d2989.config = _0x4d2989.set = function (_0x24df92) {
          var _0x56a7e7;
          var _0x3414e2;
          if (_0x24df92 != null) {
            if (typeof _0x24df92 == 'object') {
              if (_0x24df92.hasOwnProperty(_0x56a7e7 = "DECIMAL_PLACES")) {
                _0x3414e2 = _0x24df92[_0x56a7e7];
                _0x30b9f2(_0x3414e2, 0x0, 0x3b9aca00, _0x56a7e7);
                _0x5b9ac3 = _0x3414e2;
              }
              if (_0x24df92.hasOwnProperty(_0x56a7e7 = "ROUNDING_MODE")) {
                _0x3414e2 = _0x24df92[_0x56a7e7];
                _0x30b9f2(_0x3414e2, 0x0, 0x8, _0x56a7e7);
                _0x485e09 = _0x3414e2;
              }
              if (_0x24df92.hasOwnProperty(_0x56a7e7 = "EXPONENTIAL_AT")) {
                _0x3414e2 = _0x24df92[_0x56a7e7];
                if (_0x3414e2 && _0x3414e2.pop) {
                  _0x30b9f2(_0x3414e2[0x0], -0x3b9aca00, 0x0, _0x56a7e7);
                  _0x30b9f2(_0x3414e2[0x1], 0x0, 0x3b9aca00, _0x56a7e7);
                  _0x3eb3e3 = _0x3414e2[0x0];
                  _0x3993f = _0x3414e2[0x1];
                } else {
                  _0x30b9f2(_0x3414e2, -0x3b9aca00, 0x3b9aca00, _0x56a7e7);
                  _0x3eb3e3 = -(_0x3993f = _0x3414e2 < 0x0 ? -_0x3414e2 : _0x3414e2);
                }
              }
              if (_0x24df92.hasOwnProperty(_0x56a7e7 = 'RANGE')) {
                _0x3414e2 = _0x24df92[_0x56a7e7];
                if (_0x3414e2 && _0x3414e2.pop) {
                  _0x30b9f2(_0x3414e2[0x0], -0x3b9aca00, -0x1, _0x56a7e7);
                  _0x30b9f2(_0x3414e2[0x1], 0x1, 0x3b9aca00, _0x56a7e7);
                  _0x588b9f = _0x3414e2[0x0];
                  _0x36a387 = _0x3414e2[0x1];
                } else {
                  _0x30b9f2(_0x3414e2, -0x3b9aca00, 0x3b9aca00, _0x56a7e7);
                  if (_0x3414e2) {
                    _0x588b9f = -(_0x36a387 = _0x3414e2 < 0x0 ? -_0x3414e2 : _0x3414e2);
                  } else {
                    throw Error("[BigNumber Error] " + _0x56a7e7 + " cannot be zero: " + _0x3414e2);
                  }
                }
              }
              if (_0x24df92.hasOwnProperty(_0x56a7e7 = "CRYPTO")) {
                _0x3414e2 = _0x24df92[_0x56a7e7];
                if (_0x3414e2 === !!_0x3414e2) {
                  if (_0x3414e2) {
                    if (typeof crypto < 'u' && crypto && (crypto.getRandomValues || crypto.randomBytes)) {
                      _0x46f735 = _0x3414e2;
                    } else {
                      _0x46f735 = !_0x3414e2;
                      throw Error("[BigNumber Error] crypto unavailable");
                    }
                  } else {
                    _0x46f735 = _0x3414e2;
                  }
                } else {
                  throw Error("[BigNumber Error] " + _0x56a7e7 + " not true or false: " + _0x3414e2);
                }
              }
              if (_0x24df92.hasOwnProperty(_0x56a7e7 = "MODULO_MODE")) {
                _0x3414e2 = _0x24df92[_0x56a7e7];
                _0x30b9f2(_0x3414e2, 0x0, 0x9, _0x56a7e7);
                _0x4bcff3 = _0x3414e2;
              }
              if (_0x24df92.hasOwnProperty(_0x56a7e7 = 'POW_PRECISION')) {
                _0x3414e2 = _0x24df92[_0x56a7e7];
                _0x30b9f2(_0x3414e2, 0x0, 0x3b9aca00, _0x56a7e7);
                _0x15fc79 = _0x3414e2;
              }
              if (_0x24df92.hasOwnProperty(_0x56a7e7 = 'FORMAT')) {
                _0x3414e2 = _0x24df92[_0x56a7e7];
                if (typeof _0x3414e2 == "object") {
                  _0x2c96dc = _0x3414e2;
                } else {
                  throw Error("[BigNumber Error] " + _0x56a7e7 + " not an object: " + _0x3414e2);
                }
              }
              if (_0x24df92.hasOwnProperty(_0x56a7e7 = "ALPHABET")) {
                _0x3414e2 = _0x24df92[_0x56a7e7];
                if (typeof _0x3414e2 == 'string' && !/^.?$|[+\-.\s]|(.).*\1/.test(_0x3414e2)) {
                  _0x3dc1ca = _0x3414e2.slice(0x0, 0xa) == "0123456789";
                  _0x1f3459 = _0x3414e2;
                } else {
                  throw Error("[BigNumber Error] " + _0x56a7e7 + " invalid: " + _0x3414e2);
                }
              }
            } else {
              throw Error("[BigNumber Error] Object expected: " + _0x24df92);
            }
          }
          return {
            'DECIMAL_PLACES': _0x5b9ac3,
            'ROUNDING_MODE': _0x485e09,
            'EXPONENTIAL_AT': [_0x3eb3e3, _0x3993f],
            'RANGE': [_0x588b9f, _0x36a387],
            'CRYPTO': _0x46f735,
            'MODULO_MODE': _0x4bcff3,
            'POW_PRECISION': _0x15fc79,
            'FORMAT': _0x2c96dc,
            'ALPHABET': _0x1f3459
          };
        };
        _0x4d2989.isBigNumber = function (_0x24c526) {
          if (!_0x24c526 || _0x24c526._isBigNumber !== true) {
            return false;
          }
          if (!_0x4d2989.DEBUG) {
            return true;
          }
          var _0x456d7c;
          var _0x3f5e72;
          var _0x486016 = _0x24c526.c;
          var _0x582ad9 = _0x24c526.e;
          var _0x65de7c = _0x24c526.s;
          _0x3990d7: if ({}.toString.call(_0x486016) == "[object Array]") {
            if ((_0x65de7c === 0x1 || _0x65de7c === -0x1) && _0x582ad9 >= -0x3b9aca00 && _0x582ad9 <= 0x3b9aca00 && _0x582ad9 === _0x1df4d6(_0x582ad9)) {
              if (_0x486016[0x0] === 0x0) {
                if (_0x582ad9 === 0x0 && _0x486016.length === 0x1) {
                  return true;
                }
                break _0x3990d7;
              }
              _0x456d7c = (_0x582ad9 + 0x1) % 0xe;
              if (_0x456d7c < 0x1) {
                _0x456d7c += 0xe;
              }
              if (String(_0x486016[0x0]).length == _0x456d7c) {
                for (_0x456d7c = 0x0; _0x456d7c < _0x486016.length; _0x456d7c++) {
                  _0x3f5e72 = _0x486016[_0x456d7c];
                  if (_0x3f5e72 < 0x0 || _0x3f5e72 >= 0x5af3107a4000 || _0x3f5e72 !== _0x1df4d6(_0x3f5e72)) {
                    break _0x3990d7;
                  }
                }
                if (_0x3f5e72 !== 0x0) {
                  return true;
                }
              }
            }
          } else {
            if (_0x486016 === null && _0x582ad9 === null && (_0x65de7c === null || _0x65de7c === 0x1 || _0x65de7c === -0x1)) {
              return true;
            }
          }
          throw Error("[BigNumber Error] Invalid BigNumber: " + _0x24c526);
        };
        _0x4d2989.maximum = _0x4d2989.max = function () {
          return _0x49ab0c(arguments, -0x1);
        };
        _0x4d2989.minimum = _0x4d2989.min = function () {
          return _0x49ab0c(arguments, 0x1);
        };
        _0x4d2989.random = function () {
          var _0xef86c1 = Math.random() * 0x20000000000000 & 0x1fffff ? function () {
            return _0x1df4d6(Math.random() * 0x20000000000000);
          } : function () {
            return (Math.random() * 0x40000000 | 0x0) * 0x800000 + (Math.random() * 0x800000 | 0x0);
          };
          return function (_0x3d645d) {
            var _0xa282e9;
            var _0xb80598;
            var _0x1528a2;
            var _0x2b5afa;
            var _0x5e2660;
            var _0x281c55 = 0x0;
            var _0x287cd7 = [];
            var _0x19aa8c = new _0x4d2989(_0x36383b);
            if (_0x3d645d == null) {
              _0x3d645d = _0x5b9ac3;
            } else {
              _0x30b9f2(_0x3d645d, 0x0, 0x3b9aca00);
            }
            _0x2b5afa = _0x2dcea8(_0x3d645d / 0xe);
            if (_0x46f735) {
              if (crypto.getRandomValues) {
                _0xa282e9 = crypto.getRandomValues(new Uint32Array(_0x2b5afa *= 0x2));
                for (; _0x281c55 < _0x2b5afa;) {
                  _0x5e2660 = _0xa282e9[_0x281c55] * 0x20000 + (_0xa282e9[_0x281c55 + 0x1] >>> 0xb);
                  if (_0x5e2660 >= 0x1ff973cafa8000) {
                    _0xb80598 = crypto.getRandomValues(new Uint32Array(0x2));
                    _0xa282e9[_0x281c55] = _0xb80598[0x0];
                    _0xa282e9[_0x281c55 + 0x1] = _0xb80598[0x1];
                  } else {
                    _0x287cd7.push(_0x5e2660 % 0x5af3107a4000);
                    _0x281c55 += 0x2;
                  }
                }
                _0x281c55 = _0x2b5afa / 0x2;
              } else {
                if (crypto.randomBytes) {
                  _0xa282e9 = crypto.randomBytes(_0x2b5afa *= 0x7);
                  for (; _0x281c55 < _0x2b5afa;) {
                    _0x5e2660 = (_0xa282e9[_0x281c55] & 0x1f) * 0x1000000000000 + _0xa282e9[_0x281c55 + 0x1] * 0x10000000000 + _0xa282e9[_0x281c55 + 0x2] * 0x100000000 + _0xa282e9[_0x281c55 + 0x3] * 0x1000000 + (_0xa282e9[_0x281c55 + 0x4] << 0x10) + (_0xa282e9[_0x281c55 + 0x5] << 0x8) + _0xa282e9[_0x281c55 + 0x6];
                    if (_0x5e2660 >= 0x1ff973cafa8000) {
                      crypto.randomBytes(0x7).copy(_0xa282e9, _0x281c55);
                    } else {
                      _0x287cd7.push(_0x5e2660 % 0x5af3107a4000);
                      _0x281c55 += 0x7;
                    }
                  }
                  _0x281c55 = _0x2b5afa / 0x7;
                } else {
                  _0x46f735 = false;
                  throw Error("[BigNumber Error] crypto unavailable");
                }
              }
            }
            if (!_0x46f735) {
              for (; _0x281c55 < _0x2b5afa;) {
                _0x5e2660 = _0xef86c1();
                if (_0x5e2660 < 0x1ff973cafa8000) {
                  _0x287cd7[_0x281c55++] = _0x5e2660 % 0x5af3107a4000;
                }
              }
            }
            _0x2b5afa = _0x287cd7[--_0x281c55];
            _0x3d645d %= 0xe;
            if (_0x2b5afa && _0x3d645d) {
              _0x5e2660 = _0x5afd57[0xe - _0x3d645d];
              _0x287cd7[_0x281c55] = _0x1df4d6(_0x2b5afa / _0x5e2660) * _0x5e2660;
            }
            for (; _0x287cd7[_0x281c55] === 0x0; _0x287cd7.pop(), _0x281c55--) {
              ;
            }
            if (_0x281c55 < 0x0) {
              _0x287cd7 = [_0x1528a2 = 0x0];
            } else {
              for (_0x1528a2 = -0x1; _0x287cd7[0x0] === 0x0; _0x287cd7.splice(0x0, 0x1), _0x1528a2 -= 0xe) {
                ;
              }
              _0x281c55 = 0x1;
              for (_0x5e2660 = _0x287cd7[0x0]; _0x5e2660 >= 0xa; _0x5e2660 /= 0xa, _0x281c55++) {
                ;
              }
              if (_0x281c55 < 0xe) {
                _0x1528a2 -= 0xe - _0x281c55;
              }
            }
            _0x19aa8c.e = _0x1528a2;
            _0x19aa8c.c = _0x287cd7;
            return _0x19aa8c;
          };
        }();
        _0x4d2989.sum = function () {
          var _0xf7bfba = 0x1;
          var _0x31ba58 = new _0x4d2989(arguments[0x0]);
          for (; _0xf7bfba < arguments.length;) {
            _0x31ba58 = _0x31ba58.plus(arguments[_0xf7bfba++]);
          }
          return _0x31ba58;
        };
        _0x55b462 = function () {
          function _0x4e1e7d(_0x4c355b, _0x14f584, _0x3f5f74, _0x5b841f) {
            var _0x420ac1;
            var _0x59436d = [0x0];
            var _0x32d955;
            var _0x5390c2 = 0x0;
            var _0x3857e4 = _0x4c355b.length;
            for (; _0x5390c2 < _0x3857e4;) {
              for (_0x32d955 = _0x59436d.length; _0x32d955--; _0x59436d[_0x32d955] *= _0x14f584) {
                ;
              }
              _0x59436d[0x0] += _0x5b841f.indexOf(_0x4c355b.charAt(_0x5390c2++));
              for (_0x420ac1 = 0x0; _0x420ac1 < _0x59436d.length; _0x420ac1++) {
                if (_0x59436d[_0x420ac1] > _0x3f5f74 - 0x1) {
                  if (_0x59436d[_0x420ac1 + 0x1] == null) {
                    _0x59436d[_0x420ac1 + 0x1] = 0x0;
                  }
                  _0x59436d[_0x420ac1 + 0x1] += _0x59436d[_0x420ac1] / _0x3f5f74 | 0x0;
                  _0x59436d[_0x420ac1] %= _0x3f5f74;
                }
              }
            }
            return _0x59436d.reverse();
          }
          return function (_0x11c2bd, _0x57e7c6, _0x2b0eda, _0xc68f6f, _0x54ddcb) {
            var _0x3ebf57;
            var _0x22191b;
            var _0x754b3;
            var _0x367c60;
            var _0x5ccdb3;
            var _0x30e913;
            var _0x4f2011;
            var _0x1cac2f;
            var _0x5e34bd = _0x11c2bd.indexOf('.');
            var _0x3c3bdf = _0x5b9ac3;
            var _0x472a8c = _0x485e09;
            if (_0x5e34bd >= 0x0) {
              _0x367c60 = _0x15fc79;
              _0x15fc79 = 0x0;
              _0x11c2bd = _0x11c2bd.replace('.', '');
              _0x1cac2f = new _0x4d2989(_0x57e7c6);
              _0x30e913 = _0x1cac2f.pow(_0x11c2bd.length - _0x5e34bd);
              _0x15fc79 = _0x367c60;
              _0x1cac2f.c = _0x4e1e7d(_0x27ec1c(_0x4c39d4(_0x30e913.c), _0x30e913.e, '0'), 0xa, _0x2b0eda, "0123456789");
              _0x1cac2f.e = _0x1cac2f.c.length;
            }
            _0x4f2011 = _0x4e1e7d(_0x11c2bd, _0x57e7c6, _0x2b0eda, _0x54ddcb ? (_0x3ebf57 = _0x1f3459, "0123456789") : (_0x3ebf57 = "0123456789", _0x1f3459));
            _0x754b3 = _0x367c60 = _0x4f2011.length;
            for (; _0x4f2011[--_0x367c60] == 0x0; _0x4f2011.pop()) {
              ;
            }
            if (!_0x4f2011[0x0]) {
              return _0x3ebf57.charAt(0x0);
            }
            if (_0x5e34bd < 0x0) {
              --_0x754b3;
            } else {
              _0x30e913.c = _0x4f2011;
              _0x30e913.e = _0x754b3;
              _0x30e913.s = _0xc68f6f;
              _0x30e913 = _0x55b9ab(_0x30e913, _0x1cac2f, _0x3c3bdf, _0x472a8c, _0x2b0eda);
              _0x4f2011 = _0x30e913.c;
              _0x5ccdb3 = _0x30e913.r;
              _0x754b3 = _0x30e913.e;
            }
            _0x22191b = _0x754b3 + _0x3c3bdf + 0x1;
            _0x5e34bd = _0x4f2011[_0x22191b];
            _0x367c60 = _0x2b0eda / 0x2;
            _0x5ccdb3 = _0x5ccdb3 || _0x22191b < 0x0 || _0x4f2011[_0x22191b + 0x1] != null;
            _0x5ccdb3 = _0x472a8c < 0x4 ? (_0x5e34bd != null || _0x5ccdb3) && (_0x472a8c == 0x0 || _0x472a8c == (_0x30e913.s < 0x0 ? 0x3 : 0x2)) : _0x5e34bd > _0x367c60 || _0x5e34bd == _0x367c60 && (_0x472a8c == 0x4 || _0x5ccdb3 || _0x472a8c == 0x6 && _0x4f2011[_0x22191b - 0x1] & 0x1 || _0x472a8c == (_0x30e913.s < 0x0 ? 0x8 : 0x7));
            if (_0x22191b < 0x1 || !_0x4f2011[0x0]) {
              _0x11c2bd = _0x5ccdb3 ? _0x27ec1c(_0x3ebf57.charAt(0x1), -_0x3c3bdf, _0x3ebf57.charAt(0x0)) : _0x3ebf57.charAt(0x0);
            } else {
              _0x4f2011.length = _0x22191b;
              if (_0x5ccdb3) {
                for (--_0x2b0eda; ++_0x4f2011[--_0x22191b] > _0x2b0eda;) {
                  _0x4f2011[_0x22191b] = 0x0;
                  if (!_0x22191b) {
                    ++_0x754b3;
                    _0x4f2011 = [0x1].concat(_0x4f2011);
                  }
                }
              }
              for (_0x367c60 = _0x4f2011.length; !_0x4f2011[--_0x367c60];) {
                ;
              }
              _0x5e34bd = 0x0;
              for (_0x11c2bd = ''; _0x5e34bd <= _0x367c60; _0x11c2bd += _0x3ebf57.charAt(_0x4f2011[_0x5e34bd++])) {
                ;
              }
              _0x11c2bd = _0x27ec1c(_0x11c2bd, _0x754b3, _0x3ebf57.charAt(0x0));
            }
            return _0x11c2bd;
          };
        }();
        _0x55b9ab = function () {
          function _0x424c02(_0x5478eb, _0x245620, _0x4b3987) {
            var _0x4d8097;
            var _0x58f2e2;
            var _0x55c66d;
            var _0x4cdc68;
            var _0x2ba8b3 = 0x0;
            var _0x1559b7 = _0x5478eb.length;
            var _0x48f110 = _0x245620 % 0x989680;
            var _0x18ca7e = _0x245620 / 0x989680 | 0x0;
            for (_0x5478eb = _0x5478eb.slice(); _0x1559b7--;) {
              _0x55c66d = _0x5478eb[_0x1559b7] % 0x989680;
              _0x4cdc68 = _0x5478eb[_0x1559b7] / 0x989680 | 0x0;
              _0x4d8097 = _0x18ca7e * _0x55c66d + _0x4cdc68 * _0x48f110;
              _0x58f2e2 = _0x48f110 * _0x55c66d + _0x4d8097 % 0x989680 * 0x989680 + _0x2ba8b3;
              _0x2ba8b3 = (_0x58f2e2 / _0x4b3987 | 0x0) + (_0x4d8097 / 0x989680 | 0x0) + _0x18ca7e * _0x4cdc68;
              _0x5478eb[_0x1559b7] = _0x58f2e2 % _0x4b3987;
            }
            if (_0x2ba8b3) {
              _0x5478eb = [_0x2ba8b3].concat(_0x5478eb);
            }
            return _0x5478eb;
          }
          function _0x4ebe00(_0x51a1f4, _0x383d6a, _0x527f20, _0x95e099) {
            var _0x3609c8;
            var _0x48e6ca;
            if (_0x527f20 != _0x95e099) {
              _0x48e6ca = _0x527f20 > _0x95e099 ? 0x1 : -0x1;
            } else {
              for (_0x3609c8 = _0x48e6ca = 0x0; _0x3609c8 < _0x527f20; _0x3609c8++) {
                if (_0x51a1f4[_0x3609c8] != _0x383d6a[_0x3609c8]) {
                  _0x48e6ca = _0x51a1f4[_0x3609c8] > _0x383d6a[_0x3609c8] ? 0x1 : -0x1;
                  break;
                }
              }
            }
            return _0x48e6ca;
          }
          function _0x2a5c68(_0x37e4e9, _0x237b04, _0x56186a, _0x37a677) {
            var _0x924f95 = 0x0;
            for (; _0x56186a--;) {
              _0x37e4e9[_0x56186a] -= _0x924f95;
              _0x924f95 = _0x37e4e9[_0x56186a] < _0x237b04[_0x56186a] ? 0x1 : 0x0;
              _0x37e4e9[_0x56186a] = _0x924f95 * _0x37a677 + _0x37e4e9[_0x56186a] - _0x237b04[_0x56186a];
            }
            for (; !_0x37e4e9[0x0] && _0x37e4e9.length > 0x1; _0x37e4e9.splice(0x0, 0x1)) {
              ;
            }
          }
          return function (_0x58102c, _0x1fd808, _0x34e55c, _0xfad8ba, _0x38aabb) {
            var _0x4f9dc4;
            var _0x3394cc;
            var _0x5b4e7d;
            var _0x16677e;
            var _0x1079ed;
            var _0x4f79f4;
            var _0x1cc297;
            var _0x4b2c50;
            var _0x1960dc;
            var _0x210f76;
            var _0x64ea2e;
            var _0xaed546;
            var _0x135cac;
            var _0x1832b1;
            var _0x1f047f;
            var _0x40621f;
            var _0x44b3a1;
            var _0xdbbb93 = _0x58102c.s == _0x1fd808.s ? 0x1 : -0x1;
            var _0x42d52e = _0x58102c.c;
            var _0x4746e2 = _0x1fd808.c;
            if (!_0x42d52e || !_0x42d52e[0x0] || !_0x4746e2 || !_0x4746e2[0x0]) {
              return new _0x4d2989(!_0x58102c.s || !_0x1fd808.s || (_0x42d52e ? _0x4746e2 && _0x42d52e[0x0] == _0x4746e2[0x0] : !_0x4746e2) ? NaN : _0x42d52e && _0x42d52e[0x0] == 0x0 || !_0x4746e2 ? _0xdbbb93 * 0x0 : _0xdbbb93 / 0x0);
            }
            _0x4b2c50 = new _0x4d2989(_0xdbbb93);
            _0x1960dc = _0x4b2c50.c = [];
            _0x3394cc = _0x58102c.e - _0x1fd808.e;
            _0xdbbb93 = _0x34e55c + _0x3394cc + 0x1;
            if (!_0x38aabb) {
              _0x38aabb = 0x5af3107a4000;
              _0x3394cc = _0x2e81c9(_0x58102c.e / 0xe) - _0x2e81c9(_0x1fd808.e / 0xe);
              _0xdbbb93 = _0xdbbb93 / 0xe | 0x0;
            }
            for (_0x5b4e7d = 0x0; _0x4746e2[_0x5b4e7d] == (_0x42d52e[_0x5b4e7d] || 0x0); _0x5b4e7d++) {
              ;
            }
            if (_0x4746e2[_0x5b4e7d] > (_0x42d52e[_0x5b4e7d] || 0x0)) {
              _0x3394cc--;
            }
            if (_0xdbbb93 < 0x0) {
              _0x1960dc.push(0x1);
              _0x16677e = true;
            } else {
              _0x1832b1 = _0x42d52e.length;
              _0x40621f = _0x4746e2.length;
              _0x5b4e7d = 0x0;
              _0xdbbb93 += 0x2;
              _0x1079ed = _0x1df4d6(_0x38aabb / (_0x4746e2[0x0] + 0x1));
              if (_0x1079ed > 0x1) {
                _0x4746e2 = _0x424c02(_0x4746e2, _0x1079ed, _0x38aabb);
                _0x42d52e = _0x424c02(_0x42d52e, _0x1079ed, _0x38aabb);
                _0x40621f = _0x4746e2.length;
                _0x1832b1 = _0x42d52e.length;
              }
              _0x135cac = _0x40621f;
              _0x210f76 = _0x42d52e.slice(0x0, _0x40621f);
              _0x64ea2e = _0x210f76.length;
              for (; _0x64ea2e < _0x40621f; _0x210f76[_0x64ea2e++] = 0x0) {
                ;
              }
              _0x44b3a1 = _0x4746e2.slice();
              _0x44b3a1 = [0x0].concat(_0x44b3a1);
              _0x1f047f = _0x4746e2[0x0];
              if (_0x4746e2[0x1] >= _0x38aabb / 0x2) {
                _0x1f047f++;
              }
              do {
                _0x1079ed = 0x0;
                _0x4f9dc4 = _0x4ebe00(_0x4746e2, _0x210f76, _0x40621f, _0x64ea2e);
                if (_0x4f9dc4 < 0x0) {
                  _0xaed546 = _0x210f76[0x0];
                  if (_0x40621f != _0x64ea2e) {
                    _0xaed546 = _0xaed546 * _0x38aabb + (_0x210f76[0x1] || 0x0);
                  }
                  _0x1079ed = _0x1df4d6(_0xaed546 / _0x1f047f);
                  if (_0x1079ed > 0x1) {
                    if (_0x1079ed >= _0x38aabb) {
                      _0x1079ed = _0x38aabb - 0x1;
                    }
                    _0x4f79f4 = _0x424c02(_0x4746e2, _0x1079ed, _0x38aabb);
                    _0x1cc297 = _0x4f79f4.length;
                    _0x64ea2e = _0x210f76.length;
                    while (_0x4ebe00(_0x4f79f4, _0x210f76, _0x1cc297, _0x64ea2e) == 0x1) {
                      _0x1079ed--;
                      _0x2a5c68(_0x4f79f4, _0x40621f < _0x1cc297 ? _0x44b3a1 : _0x4746e2, _0x1cc297, _0x38aabb);
                      _0x1cc297 = _0x4f79f4.length;
                      _0x4f9dc4 = 0x1;
                    }
                  } else {
                    if (_0x1079ed == 0x0) {
                      _0x4f9dc4 = _0x1079ed = 0x1;
                    }
                    _0x4f79f4 = _0x4746e2.slice();
                    _0x1cc297 = _0x4f79f4.length;
                  }
                  if (_0x1cc297 < _0x64ea2e) {
                    _0x4f79f4 = [0x0].concat(_0x4f79f4);
                  }
                  _0x2a5c68(_0x210f76, _0x4f79f4, _0x64ea2e, _0x38aabb);
                  _0x64ea2e = _0x210f76.length;
                  if (_0x4f9dc4 == -0x1) {
                    while (_0x4ebe00(_0x4746e2, _0x210f76, _0x40621f, _0x64ea2e) < 0x1) {
                      _0x1079ed++;
                      _0x2a5c68(_0x210f76, _0x40621f < _0x64ea2e ? _0x44b3a1 : _0x4746e2, _0x64ea2e, _0x38aabb);
                      _0x64ea2e = _0x210f76.length;
                    }
                  }
                } else {
                  if (_0x4f9dc4 === 0x0) {
                    _0x1079ed++;
                    _0x210f76 = [0x0];
                  }
                }
                _0x1960dc[_0x5b4e7d++] = _0x1079ed;
                if (_0x210f76[0x0]) {
                  _0x210f76[_0x64ea2e++] = _0x42d52e[_0x135cac] || 0x0;
                } else {
                  _0x210f76 = [_0x42d52e[_0x135cac]];
                  _0x64ea2e = 0x1;
                }
              } while ((_0x135cac++ < _0x1832b1 || _0x210f76[0x0] != null) && _0xdbbb93--);
              _0x16677e = _0x210f76[0x0] != null;
              if (!_0x1960dc[0x0]) {
                _0x1960dc.splice(0x0, 0x1);
              }
            }
            if (_0x38aabb == 0x5af3107a4000) {
              _0x5b4e7d = 0x1;
              for (_0xdbbb93 = _0x1960dc[0x0]; _0xdbbb93 >= 0xa; _0xdbbb93 /= 0xa, _0x5b4e7d++) {
                ;
              }
              _0x449e5c(_0x4b2c50, _0x34e55c + (_0x4b2c50.e = _0x5b4e7d + _0x3394cc * 0xe - 0x1) + 0x1, _0xfad8ba, _0x16677e);
            } else {
              _0x4b2c50.e = _0x3394cc;
              _0x4b2c50.r = +_0x16677e;
            }
            return _0x4b2c50;
          };
        }();
        function _0xb6b80c(_0x4e1316, _0x43c7fc, _0x3324a7, _0x470edd) {
          var _0x4b2c84;
          var _0x3cbdf1;
          var _0x131401;
          var _0x53d49b;
          var _0x56a188;
          if (_0x3324a7 == null) {
            _0x3324a7 = _0x485e09;
          } else {
            _0x30b9f2(_0x3324a7, 0x0, 0x8);
          }
          if (!_0x4e1316.c) {
            return _0x4e1316.toString();
          }
          _0x4b2c84 = _0x4e1316.c[0x0];
          _0x131401 = _0x4e1316.e;
          if (_0x43c7fc == null) {
            _0x56a188 = _0x4c39d4(_0x4e1316.c);
            _0x56a188 = _0x470edd == 0x1 || _0x470edd == 0x2 && (_0x131401 <= _0x3eb3e3 || _0x131401 >= _0x3993f) ? _0x1fa5df(_0x56a188, _0x131401) : _0x27ec1c(_0x56a188, _0x131401, '0');
          } else {
            _0x4e1316 = _0x449e5c(new _0x4d2989(_0x4e1316), _0x43c7fc, _0x3324a7);
            _0x3cbdf1 = _0x4e1316.e;
            _0x56a188 = _0x4c39d4(_0x4e1316.c);
            _0x53d49b = _0x56a188.length;
            if (_0x470edd == 0x1 || _0x470edd == 0x2 && (_0x43c7fc <= _0x3cbdf1 || _0x3cbdf1 <= _0x3eb3e3)) {
              for (; _0x53d49b < _0x43c7fc; _0x56a188 += '0', _0x53d49b++) {
                ;
              }
              _0x56a188 = _0x1fa5df(_0x56a188, _0x3cbdf1);
            } else {
              _0x43c7fc -= _0x131401 + (_0x470edd === 0x2 && _0x3cbdf1 > _0x131401);
              _0x56a188 = _0x27ec1c(_0x56a188, _0x3cbdf1, '0');
              if (_0x3cbdf1 + 0x1 > _0x53d49b) {
                if (--_0x43c7fc > 0x0) {
                  for (_0x56a188 += '.'; _0x43c7fc--; _0x56a188 += '0') {
                    ;
                  }
                }
              } else {
                _0x43c7fc += _0x3cbdf1 - _0x53d49b;
                if (_0x43c7fc > 0x0) {
                  if (_0x3cbdf1 + 0x1 == _0x53d49b) {
                    _0x56a188 += '.';
                  }
                  for (; _0x43c7fc--; _0x56a188 += '0') {
                    ;
                  }
                }
              }
            }
          }
          return _0x4e1316.s < 0x0 && _0x4b2c84 ? '-' + _0x56a188 : _0x56a188;
        }
        function _0x49ab0c(_0x1a5d2e, _0x36d41f) {
          var _0x656f6d;
          var _0x16e399;
          var _0x2852f0 = 0x1;
          var _0x290737 = new _0x4d2989(_0x1a5d2e[0x0]);
          for (; _0x2852f0 < _0x1a5d2e.length; _0x2852f0++) {
            _0x16e399 = new _0x4d2989(_0x1a5d2e[_0x2852f0]);
            if (!_0x16e399.s || (_0x656f6d = _0x7e2edd(_0x290737, _0x16e399)) === _0x36d41f || _0x656f6d === 0x0 && _0x290737.s === _0x36d41f) {
              _0x290737 = _0x16e399;
            }
          }
          return _0x290737;
        }
        function _0x537388(_0x1bf959, _0x5f524e, _0x294a36) {
          var _0x3ebd92 = 0x1;
          var _0x830686 = _0x5f524e.length;
          for (; !_0x5f524e[--_0x830686]; _0x5f524e.pop()) {
            ;
          }
          for (_0x830686 = _0x5f524e[0x0]; _0x830686 >= 0xa; _0x830686 /= 0xa, _0x3ebd92++) {
            ;
          }
          if ((_0x294a36 = _0x3ebd92 + _0x294a36 * 0xe - 0x1) > _0x36a387) {
            _0x1bf959.c = _0x1bf959.e = null;
          } else {
            if (_0x294a36 < _0x588b9f) {
              _0x1bf959.c = [_0x1bf959.e = 0x0];
            } else {
              _0x1bf959.e = _0x294a36;
              _0x1bf959.c = _0x5f524e;
            }
          }
          return _0x1bf959;
        }
        _0x3f388e = function () {
          var _0x367b04 = /^(-?)0([xbo])(?=\w[\w.]*$)/i;
          var _0x257561 = /^([^.]+)\.$/;
          var _0x3b6fd8 = /^\.([^.]+)$/;
          var _0x5d8092 = /^-?(Infinity|NaN)$/;
          var _0x111509 = /^\s*\+(?=[\w.])|^\s+|\s+$/g;
          return function (_0x5a3258, _0x1f7163, _0x106ecc, _0xd6e2b4) {
            var _0xb638a5;
            var _0x2b1153 = _0x106ecc ? _0x1f7163 : _0x1f7163.replace(_0x111509, '');
            if (_0x5d8092.test(_0x2b1153)) {
              _0x5a3258.s = isNaN(_0x2b1153) ? null : _0x2b1153 < 0x0 ? -0x1 : 0x1;
            } else {
              if (!_0x106ecc) {
                _0x2b1153 = _0x2b1153.replace(_0x367b04, function (_0x1fe83e, _0x120d14, _0x4a49c1) {
                  _0xb638a5 = (_0x4a49c1 = _0x4a49c1.toLowerCase()) == 'x' ? 0x10 : _0x4a49c1 == 'b' ? 0x2 : 0x8;
                  return !_0xd6e2b4 || _0xd6e2b4 == _0xb638a5 ? _0x120d14 : _0x1fe83e;
                });
                if (_0xd6e2b4) {
                  _0xb638a5 = _0xd6e2b4;
                  _0x2b1153 = _0x2b1153.replace(_0x257561, '$1').replace(_0x3b6fd8, "0.$1");
                }
                if (_0x1f7163 != _0x2b1153) {
                  return new _0x4d2989(_0x2b1153, _0xb638a5);
                }
              }
              if (_0x4d2989.DEBUG) {
                throw Error("[BigNumber Error] Not a" + (_0xd6e2b4 ? " base " + _0xd6e2b4 : '') + " number: " + _0x1f7163);
              }
              _0x5a3258.s = null;
            }
            _0x5a3258.c = _0x5a3258.e = null;
          };
        }();
        function _0x449e5c(_0x4f16e7, _0xc4756a, _0x544446, _0x4d6acc) {
          var _0x49cb62;
          var _0x2c940e;
          var _0x1bd1f1;
          var _0x3fe968;
          var _0x142414;
          var _0x3bf7b2;
          var _0x4e89a6;
          var _0x3120d6 = _0x4f16e7.c;
          if (_0x3120d6) {
            _0x310940: {
              _0x49cb62 = 0x1;
              for (_0x3fe968 = _0x3120d6[0x0]; _0x3fe968 >= 0xa; _0x3fe968 /= 0xa, _0x49cb62++) {
                ;
              }
              _0x2c940e = _0xc4756a - _0x49cb62;
              if (_0x2c940e < 0x0) {
                _0x2c940e += 0xe;
                _0x1bd1f1 = _0xc4756a;
                _0x142414 = _0x3120d6[_0x3bf7b2 = 0x0];
                _0x4e89a6 = _0x1df4d6(_0x142414 / _0x5afd57[_0x49cb62 - _0x1bd1f1 - 0x1] % 0xa);
              } else {
                _0x3bf7b2 = _0x2dcea8((_0x2c940e + 0x1) / 0xe);
                if (_0x3bf7b2 >= _0x3120d6.length) {
                  if (_0x4d6acc) {
                    for (; _0x3120d6.length <= _0x3bf7b2; _0x3120d6.push(0x0)) {
                      ;
                    }
                    _0x142414 = _0x4e89a6 = 0x0;
                    _0x49cb62 = 0x1;
                    _0x2c940e %= 0xe;
                    _0x1bd1f1 = _0x2c940e - 0xe + 0x1;
                  } else {
                    break _0x310940;
                  }
                } else {
                  _0x142414 = _0x3fe968 = _0x3120d6[_0x3bf7b2];
                  for (_0x49cb62 = 0x1; _0x3fe968 >= 0xa; _0x3fe968 /= 0xa, _0x49cb62++) {
                    ;
                  }
                  _0x2c940e %= 0xe;
                  _0x1bd1f1 = _0x2c940e - 0xe + _0x49cb62;
                  _0x4e89a6 = _0x1bd1f1 < 0x0 ? 0x0 : _0x1df4d6(_0x142414 / _0x5afd57[_0x49cb62 - _0x1bd1f1 - 0x1] % 0xa);
                }
              }
              _0x4d6acc = _0x4d6acc || _0xc4756a < 0x0 || _0x3120d6[_0x3bf7b2 + 0x1] != null || (_0x1bd1f1 < 0x0 ? _0x142414 : _0x142414 % _0x5afd57[_0x49cb62 - _0x1bd1f1 - 0x1]);
              _0x4d6acc = _0x544446 < 0x4 ? (_0x4e89a6 || _0x4d6acc) && (_0x544446 == 0x0 || _0x544446 == (_0x4f16e7.s < 0x0 ? 0x3 : 0x2)) : _0x4e89a6 > 0x5 || _0x4e89a6 == 0x5 && (_0x544446 == 0x4 || _0x4d6acc || _0x544446 == 0x6 && (_0x2c940e > 0x0 ? _0x1bd1f1 > 0x0 ? _0x142414 / _0x5afd57[_0x49cb62 - _0x1bd1f1] : 0x0 : _0x3120d6[_0x3bf7b2 - 0x1]) % 0xa & 0x1 || _0x544446 == (_0x4f16e7.s < 0x0 ? 0x8 : 0x7));
              if (_0xc4756a < 0x1 || !_0x3120d6[0x0]) {
                _0x3120d6.length = 0x0;
                if (_0x4d6acc) {
                  _0xc4756a -= _0x4f16e7.e + 0x1;
                  _0x3120d6[0x0] = _0x5afd57[(0xe - _0xc4756a % 0xe) % 0xe];
                  _0x4f16e7.e = -_0xc4756a || 0x0;
                } else {
                  _0x3120d6[0x0] = _0x4f16e7.e = 0x0;
                }
                return _0x4f16e7;
              }
              if (_0x2c940e == 0x0) {
                _0x3120d6.length = _0x3bf7b2;
                _0x3fe968 = 0x1;
                _0x3bf7b2--;
              } else {
                _0x3120d6.length = _0x3bf7b2 + 0x1;
                _0x3fe968 = _0x5afd57[0xe - _0x2c940e];
                _0x3120d6[_0x3bf7b2] = _0x1bd1f1 > 0x0 ? _0x1df4d6(_0x142414 / _0x5afd57[_0x49cb62 - _0x1bd1f1] % _0x5afd57[_0x1bd1f1]) * _0x3fe968 : 0x0;
              }
              if (_0x4d6acc) {
                for (;;) {
                  if (_0x3bf7b2 == 0x0) {
                    _0x2c940e = 0x1;
                    for (_0x1bd1f1 = _0x3120d6[0x0]; _0x1bd1f1 >= 0xa; _0x1bd1f1 /= 0xa, _0x2c940e++) {
                      ;
                    }
                    _0x1bd1f1 = _0x3120d6[0x0] += _0x3fe968;
                    for (_0x3fe968 = 0x1; _0x1bd1f1 >= 0xa; _0x1bd1f1 /= 0xa, _0x3fe968++) {
                      ;
                    }
                    if (_0x2c940e != _0x3fe968) {
                      _0x4f16e7.e++;
                      if (_0x3120d6[0x0] == 0x5af3107a4000) {
                        _0x3120d6[0x0] = 0x1;
                      }
                    }
                    break;
                  } else {
                    _0x3120d6[_0x3bf7b2] += _0x3fe968;
                    if (_0x3120d6[_0x3bf7b2] != 0x5af3107a4000) {
                      break;
                    }
                    _0x3120d6[_0x3bf7b2--] = 0x0;
                    _0x3fe968 = 0x1;
                  }
                }
              }
              for (_0x2c940e = _0x3120d6.length; _0x3120d6[--_0x2c940e] === 0x0; _0x3120d6.pop()) {
                ;
              }
            }
            if (_0x4f16e7.e > _0x36a387) {
              _0x4f16e7.c = _0x4f16e7.e = null;
            } else {
              if (_0x4f16e7.e < _0x588b9f) {
                _0x4f16e7.c = [_0x4f16e7.e = 0x0];
              }
            }
          }
          return _0x4f16e7;
        }
        function _0x4c1ba0(_0x212f0f) {
          var _0x20fac2;
          var _0x2d6c3a = _0x212f0f.e;
          if (_0x2d6c3a === null) {
            return _0x212f0f.toString();
          }
          _0x20fac2 = _0x4c39d4(_0x212f0f.c);
          _0x20fac2 = _0x2d6c3a <= _0x3eb3e3 || _0x2d6c3a >= _0x3993f ? _0x1fa5df(_0x20fac2, _0x2d6c3a) : _0x27ec1c(_0x20fac2, _0x2d6c3a, '0');
          return _0x212f0f.s < 0x0 ? '-' + _0x20fac2 : _0x20fac2;
        }
        _0x4db8ff.absoluteValue = _0x4db8ff.abs = function () {
          var _0x454c39 = new _0x4d2989(this);
          if (_0x454c39.s < 0x0) {
            _0x454c39.s = 0x1;
          }
          return _0x454c39;
        };
        _0x4db8ff.comparedTo = function (_0x4a228b, _0x237590) {
          return _0x7e2edd(this, new _0x4d2989(_0x4a228b, _0x237590));
        };
        _0x4db8ff.decimalPlaces = _0x4db8ff.dp = function (_0x112cd0, _0x1b94b5) {
          var _0x3dd302;
          var _0x1e7787;
          var _0x1197c9;
          var _0x342060 = this;
          if (_0x112cd0 != null) {
            _0x30b9f2(_0x112cd0, 0x0, 0x3b9aca00);
            if (_0x1b94b5 == null) {
              _0x1b94b5 = _0x485e09;
            } else {
              _0x30b9f2(_0x1b94b5, 0x0, 0x8);
            }
            return _0x449e5c(new _0x4d2989(_0x342060), _0x112cd0 + _0x342060.e + 0x1, _0x1b94b5);
          }
          if (!(_0x3dd302 = _0x342060.c)) {
            return null;
          }
          _0x1e7787 = ((_0x1197c9 = _0x3dd302.length - 0x1) - _0x2e81c9(this.e / 0xe)) * 0xe;
          if (_0x1197c9 = _0x3dd302[_0x1197c9]) {
            for (; _0x1197c9 % 0xa == 0x0; _0x1197c9 /= 0xa, _0x1e7787--) {
              ;
            }
          }
          if (_0x1e7787 < 0x0) {
            _0x1e7787 = 0x0;
          }
          return _0x1e7787;
        };
        _0x4db8ff.dividedBy = _0x4db8ff.div = function (_0x31eebc, _0x2baf2e) {
          return _0x55b9ab(this, new _0x4d2989(_0x31eebc, _0x2baf2e), _0x5b9ac3, _0x485e09);
        };
        _0x4db8ff.dividedToIntegerBy = _0x4db8ff.idiv = function (_0x3c4291, _0x5b7073) {
          return _0x55b9ab(this, new _0x4d2989(_0x3c4291, _0x5b7073), 0x0, 0x1);
        };
        _0x4db8ff.exponentiatedBy = _0x4db8ff.pow = function (_0x6b0280, _0x4d6ede) {
          var _0xb912a0;
          var _0x197ade;
          var _0x42d4d5;
          var _0x2b841f;
          var _0x31610e;
          var _0x5336a3;
          var _0x34a1d7;
          var _0x5dbe09;
          var _0x40ceb9;
          var _0x27d261 = this;
          _0x6b0280 = new _0x4d2989(_0x6b0280);
          if (_0x6b0280.c && !_0x6b0280.isInteger()) {
            throw Error("[BigNumber Error] Exponent not an integer: " + _0x4c1ba0(_0x6b0280));
          }
          if (_0x4d6ede != null) {
            _0x4d6ede = new _0x4d2989(_0x4d6ede);
          }
          _0x5336a3 = _0x6b0280.e > 0xe;
          if (!_0x27d261.c || !_0x27d261.c[0x0] || _0x27d261.c[0x0] == 0x1 && !_0x27d261.e && _0x27d261.c.length == 0x1 || !_0x6b0280.c || !_0x6b0280.c[0x0]) {
            _0x40ceb9 = new _0x4d2989(Math.pow(+_0x4c1ba0(_0x27d261), _0x5336a3 ? _0x6b0280.s * (0x2 - _0x52805f(_0x6b0280)) : +_0x4c1ba0(_0x6b0280)));
            return _0x4d6ede ? _0x40ceb9.mod(_0x4d6ede) : _0x40ceb9;
          }
          _0x34a1d7 = _0x6b0280.s < 0x0;
          if (_0x4d6ede) {
            if (_0x4d6ede.c ? !_0x4d6ede.c[0x0] : !_0x4d6ede.s) {
              return new _0x4d2989(NaN);
            }
            _0x197ade = !_0x34a1d7 && _0x27d261.isInteger() && _0x4d6ede.isInteger();
            if (_0x197ade) {
              _0x27d261 = _0x27d261.mod(_0x4d6ede);
            }
          } else {
            if (_0x6b0280.e > 0x9 && (_0x27d261.e > 0x0 || _0x27d261.e < -0x1 || (_0x27d261.e == 0x0 ? _0x27d261.c[0x0] > 0x1 || _0x5336a3 && _0x27d261.c[0x1] >= 0xe4e1c00 : _0x27d261.c[0x0] < 0x48c273950000 || _0x5336a3 && _0x27d261.c[0x0] <= 0x5af301938d80))) {
              _0x2b841f = _0x27d261.s < 0x0 && _0x52805f(_0x6b0280) ? -0x0 : 0x0;
              if (_0x27d261.e > -0x1) {
                _0x2b841f = 0x1 / _0x2b841f;
              }
              return new _0x4d2989(_0x34a1d7 ? 0x1 / _0x2b841f : _0x2b841f);
            } else {
              if (_0x15fc79) {
                _0x2b841f = _0x2dcea8(_0x15fc79 / 0xe + 0x2);
              }
            }
          }
          if (_0x5336a3) {
            _0xb912a0 = new _0x4d2989(0.5);
            if (_0x34a1d7) {
              _0x6b0280.s = 0x1;
            }
            _0x5dbe09 = _0x52805f(_0x6b0280);
          } else {
            _0x42d4d5 = Math.abs(+_0x4c1ba0(_0x6b0280));
            _0x5dbe09 = _0x42d4d5 % 0x2;
          }
          _0x40ceb9 = new _0x4d2989(_0x36383b);
          for (;;) {
            if (_0x5dbe09) {
              _0x40ceb9 = _0x40ceb9.times(_0x27d261);
              if (!_0x40ceb9.c) {
                break;
              }
              if (_0x2b841f) {
                if (_0x40ceb9.c.length > _0x2b841f) {
                  _0x40ceb9.c.length = _0x2b841f;
                }
              } else {
                if (_0x197ade) {
                  _0x40ceb9 = _0x40ceb9.mod(_0x4d6ede);
                }
              }
            }
            if (_0x42d4d5) {
              _0x42d4d5 = _0x1df4d6(_0x42d4d5 / 0x2);
              if (_0x42d4d5 === 0x0) {
                break;
              }
              _0x5dbe09 = _0x42d4d5 % 0x2;
            } else {
              _0x6b0280 = _0x6b0280.times(_0xb912a0);
              _0x449e5c(_0x6b0280, _0x6b0280.e + 0x1, 0x1);
              if (_0x6b0280.e > 0xe) {
                _0x5dbe09 = _0x52805f(_0x6b0280);
              } else {
                _0x42d4d5 = +_0x4c1ba0(_0x6b0280);
                if (_0x42d4d5 === 0x0) {
                  break;
                }
                _0x5dbe09 = _0x42d4d5 % 0x2;
              }
            }
            _0x27d261 = _0x27d261.times(_0x27d261);
            if (_0x2b841f) {
              if (_0x27d261.c && _0x27d261.c.length > _0x2b841f) {
                _0x27d261.c.length = _0x2b841f;
              }
            } else {
              if (_0x197ade) {
                _0x27d261 = _0x27d261.mod(_0x4d6ede);
              }
            }
          }
          if (_0x197ade) {
            return _0x40ceb9;
          }
          if (_0x34a1d7) {
            _0x40ceb9 = _0x36383b.div(_0x40ceb9);
          }
          return _0x4d6ede ? _0x40ceb9.mod(_0x4d6ede) : _0x2b841f ? _0x449e5c(_0x40ceb9, _0x15fc79, _0x485e09, _0x31610e) : _0x40ceb9;
        };
        _0x4db8ff.integerValue = function (_0x5cf34b) {
          var _0x274b7d = new _0x4d2989(this);
          if (_0x5cf34b == null) {
            _0x5cf34b = _0x485e09;
          } else {
            _0x30b9f2(_0x5cf34b, 0x0, 0x8);
          }
          return _0x449e5c(_0x274b7d, _0x274b7d.e + 0x1, _0x5cf34b);
        };
        _0x4db8ff.isEqualTo = _0x4db8ff.eq = function (_0x301fb5, _0x467070) {
          return _0x7e2edd(this, new _0x4d2989(_0x301fb5, _0x467070)) === 0x0;
        };
        _0x4db8ff.isFinite = function () {
          return !!this.c;
        };
        _0x4db8ff.isGreaterThan = _0x4db8ff.gt = function (_0x52b35e, _0x9a4970) {
          return _0x7e2edd(this, new _0x4d2989(_0x52b35e, _0x9a4970)) > 0x0;
        };
        _0x4db8ff.isGreaterThanOrEqualTo = _0x4db8ff.gte = function (_0x3e8db3, _0xc62d41) {
          return (_0xc62d41 = _0x7e2edd(this, new _0x4d2989(_0x3e8db3, _0xc62d41))) === 0x1 || _0xc62d41 === 0x0;
        };
        _0x4db8ff.isInteger = function () {
          return !!this.c && _0x2e81c9(this.e / 0xe) > this.c.length - 0x2;
        };
        _0x4db8ff.isLessThan = _0x4db8ff.lt = function (_0x2e7e5e, _0x4910ea) {
          return _0x7e2edd(this, new _0x4d2989(_0x2e7e5e, _0x4910ea)) < 0x0;
        };
        _0x4db8ff.isLessThanOrEqualTo = _0x4db8ff.lte = function (_0x1ea862, _0x100b73) {
          return (_0x100b73 = _0x7e2edd(this, new _0x4d2989(_0x1ea862, _0x100b73))) === -0x1 || _0x100b73 === 0x0;
        };
        _0x4db8ff.isNaN = function () {
          return !this.s;
        };
        _0x4db8ff.isNegative = function () {
          return this.s < 0x0;
        };
        _0x4db8ff.isPositive = function () {
          return this.s > 0x0;
        };
        _0x4db8ff.isZero = function () {
          return !!this.c && this.c[0x0] == 0x0;
        };
        _0x4db8ff.minus = function (_0x3a385d, _0x119dc2) {
          var _0x54d442;
          var _0x4b656b;
          var _0x363de4;
          var _0x227bd6;
          var _0x4b6009 = this;
          var _0x4269bf = _0x4b6009.s;
          _0x3a385d = new _0x4d2989(_0x3a385d, _0x119dc2);
          _0x119dc2 = _0x3a385d.s;
          if (!_0x4269bf || !_0x119dc2) {
            return new _0x4d2989(NaN);
          }
          if (_0x4269bf != _0x119dc2) {
            _0x3a385d.s = -_0x119dc2;
            return _0x4b6009.plus(_0x3a385d);
          }
          var _0x5b295b = _0x4b6009.e / 0xe;
          var _0x76f89 = _0x3a385d.e / 0xe;
          var _0x32f769 = _0x4b6009.c;
          var _0x938f84 = _0x3a385d.c;
          if (!_0x5b295b || !_0x76f89) {
            if (!_0x32f769 || !_0x938f84) {
              return _0x32f769 ? (_0x3a385d.s = -_0x119dc2, _0x3a385d) : new _0x4d2989(_0x938f84 ? _0x4b6009 : NaN);
            }
            if (!_0x32f769[0x0] || !_0x938f84[0x0]) {
              return _0x938f84[0x0] ? (_0x3a385d.s = -_0x119dc2, _0x3a385d) : new _0x4d2989(_0x32f769[0x0] ? _0x4b6009 : _0x485e09 == 0x3 ? -0x0 : 0x0);
            }
          }
          _0x5b295b = _0x2e81c9(_0x5b295b);
          _0x76f89 = _0x2e81c9(_0x76f89);
          _0x32f769 = _0x32f769.slice();
          if (_0x4269bf = _0x5b295b - _0x76f89) {
            if (_0x227bd6 = _0x4269bf < 0x0) {
              _0x4269bf = -_0x4269bf;
              _0x363de4 = _0x32f769;
            } else {
              _0x76f89 = _0x5b295b;
              _0x363de4 = _0x938f84;
            }
            _0x363de4.reverse();
            for (_0x119dc2 = _0x4269bf; _0x119dc2--; _0x363de4.push(0x0)) {
              ;
            }
            _0x363de4.reverse();
          } else {
            _0x4b656b = (_0x227bd6 = (_0x4269bf = _0x32f769.length) < (_0x119dc2 = _0x938f84.length)) ? _0x4269bf : _0x119dc2;
            for (_0x4269bf = _0x119dc2 = 0x0; _0x119dc2 < _0x4b656b; _0x119dc2++) {
              if (_0x32f769[_0x119dc2] != _0x938f84[_0x119dc2]) {
                _0x227bd6 = _0x32f769[_0x119dc2] < _0x938f84[_0x119dc2];
                break;
              }
            }
          }
          if (_0x227bd6) {
            _0x363de4 = _0x32f769;
            _0x32f769 = _0x938f84;
            _0x938f84 = _0x363de4;
            _0x3a385d.s = -_0x3a385d.s;
          }
          _0x119dc2 = (_0x4b656b = _0x938f84.length) - (_0x54d442 = _0x32f769.length);
          if (_0x119dc2 > 0x0) {
            for (; _0x119dc2--; _0x32f769[_0x54d442++] = 0x0) {
              ;
            }
          }
          _0x119dc2 = 99999999999999;
          for (; _0x4b656b > _0x4269bf;) {
            if (_0x32f769[--_0x4b656b] < _0x938f84[_0x4b656b]) {
              for (_0x54d442 = _0x4b656b; _0x54d442 && !_0x32f769[--_0x54d442]; _0x32f769[_0x54d442] = _0x119dc2) {
                ;
              }
              --_0x32f769[_0x54d442];
              _0x32f769[_0x4b656b] += 0x5af3107a4000;
            }
            _0x32f769[_0x4b656b] -= _0x938f84[_0x4b656b];
          }
          for (; _0x32f769[0x0] == 0x0; _0x32f769.splice(0x0, 0x1), --_0x76f89) {
            ;
          }
          if (!_0x32f769[0x0]) {
            _0x3a385d.s = _0x485e09 == 0x3 ? -0x1 : 0x1;
            _0x3a385d.c = [_0x3a385d.e = 0x0];
            return _0x3a385d;
          }
          return _0x537388(_0x3a385d, _0x32f769, _0x76f89);
        };
        _0x4db8ff.modulo = _0x4db8ff.mod = function (_0x1d222a, _0x4125e1) {
          var _0x4d52bc;
          var _0x3e4b54;
          var _0x4bf7d1 = this;
          _0x1d222a = new _0x4d2989(_0x1d222a, _0x4125e1);
          if (!_0x4bf7d1.c || !_0x1d222a.s || _0x1d222a.c && !_0x1d222a.c[0x0]) {
            return new _0x4d2989(NaN);
          } else {
            if (!_0x1d222a.c || _0x4bf7d1.c && !_0x4bf7d1.c[0x0]) {
              return new _0x4d2989(_0x4bf7d1);
            }
          }
          if (_0x4bcff3 == 0x9) {
            _0x3e4b54 = _0x1d222a.s;
            _0x1d222a.s = 0x1;
            _0x4d52bc = _0x55b9ab(_0x4bf7d1, _0x1d222a, 0x0, 0x3);
            _0x1d222a.s = _0x3e4b54;
            _0x4d52bc.s *= _0x3e4b54;
          } else {
            _0x4d52bc = _0x55b9ab(_0x4bf7d1, _0x1d222a, 0x0, _0x4bcff3);
          }
          _0x1d222a = _0x4bf7d1.minus(_0x4d52bc.times(_0x1d222a));
          if (!_0x1d222a.c[0x0] && _0x4bcff3 == 0x1) {
            _0x1d222a.s = _0x4bf7d1.s;
          }
          return _0x1d222a;
        };
        _0x4db8ff.multipliedBy = _0x4db8ff.times = function (_0x924044, _0x51da18) {
          var _0x5b72ff;
          var _0x4b2aa3;
          var _0x2f3c8f;
          var _0x51dd86;
          var _0xf494a0;
          var _0x1ae435;
          var _0x432d18;
          var _0x55dcc3;
          var _0x57d036;
          var _0x4089b4;
          var _0x30bdac;
          var _0x1a388c;
          var _0xb9af4a;
          var _0x8d94eb = this;
          var _0x3f363b = _0x8d94eb.c;
          var _0x4cd5e4 = (_0x924044 = new _0x4d2989(_0x924044, _0x51da18)).c;
          if (!_0x3f363b || !_0x4cd5e4 || !_0x3f363b[0x0] || !_0x4cd5e4[0x0]) {
            if (!_0x8d94eb.s || !_0x924044.s || _0x3f363b && !_0x3f363b[0x0] && !_0x4cd5e4 || _0x4cd5e4 && !_0x4cd5e4[0x0] && !_0x3f363b) {
              _0x924044.c = _0x924044.e = _0x924044.s = null;
            } else {
              _0x924044.s *= _0x8d94eb.s;
              if (!_0x3f363b || !_0x4cd5e4) {
                _0x924044.c = _0x924044.e = null;
              } else {
                _0x924044.c = [0x0];
                _0x924044.e = 0x0;
              }
            }
            return _0x924044;
          }
          _0x4b2aa3 = _0x2e81c9(_0x8d94eb.e / 0xe) + _0x2e81c9(_0x924044.e / 0xe);
          _0x924044.s *= _0x8d94eb.s;
          _0x432d18 = _0x3f363b.length;
          _0x4089b4 = _0x4cd5e4.length;
          if (_0x432d18 < _0x4089b4) {
            _0xb9af4a = _0x3f363b;
            _0x3f363b = _0x4cd5e4;
            _0x4cd5e4 = _0xb9af4a;
            _0x2f3c8f = _0x432d18;
            _0x432d18 = _0x4089b4;
            _0x4089b4 = _0x2f3c8f;
          }
          _0x2f3c8f = _0x432d18 + _0x4089b4;
          for (_0xb9af4a = []; _0x2f3c8f--; _0xb9af4a.push(0x0)) {
            ;
          }
          0x5af3107a4000;
          0x989680;
          for (_0x2f3c8f = _0x4089b4; --_0x2f3c8f >= 0x0;) {
            _0x5b72ff = 0x0;
            _0x30bdac = _0x4cd5e4[_0x2f3c8f] % 0x989680;
            _0x1a388c = _0x4cd5e4[_0x2f3c8f] / 0x989680 | 0x0;
            _0xf494a0 = _0x432d18;
            for (_0x51dd86 = _0x2f3c8f + _0xf494a0; _0x51dd86 > _0x2f3c8f;) {
              _0x55dcc3 = _0x3f363b[--_0xf494a0] % 0x989680;
              _0x57d036 = _0x3f363b[_0xf494a0] / 0x989680 | 0x0;
              _0x1ae435 = _0x1a388c * _0x55dcc3 + _0x57d036 * _0x30bdac;
              _0x55dcc3 = _0x30bdac * _0x55dcc3 + _0x1ae435 % 0x989680 * 0x989680 + _0xb9af4a[_0x51dd86] + _0x5b72ff;
              _0x5b72ff = (_0x55dcc3 / 0x5af3107a4000 | 0x0) + (_0x1ae435 / 0x989680 | 0x0) + _0x1a388c * _0x57d036;
              _0xb9af4a[_0x51dd86--] = _0x55dcc3 % 0x5af3107a4000;
            }
            _0xb9af4a[_0x51dd86] = _0x5b72ff;
          }
          if (_0x5b72ff) {
            ++_0x4b2aa3;
          } else {
            _0xb9af4a.splice(0x0, 0x1);
          }
          return _0x537388(_0x924044, _0xb9af4a, _0x4b2aa3);
        };
        _0x4db8ff.negated = function () {
          var _0x17937e = new _0x4d2989(this);
          _0x17937e.s = -_0x17937e.s || null;
          return _0x17937e;
        };
        _0x4db8ff.plus = function (_0x53f3d1, _0x346595) {
          var _0x1fa46c;
          var _0x3ef1a5 = this;
          var _0x58a5a0 = _0x3ef1a5.s;
          _0x53f3d1 = new _0x4d2989(_0x53f3d1, _0x346595);
          _0x346595 = _0x53f3d1.s;
          if (!_0x58a5a0 || !_0x346595) {
            return new _0x4d2989(NaN);
          }
          if (_0x58a5a0 != _0x346595) {
            _0x53f3d1.s = -_0x346595;
            return _0x3ef1a5.minus(_0x53f3d1);
          }
          var _0x49573f = _0x3ef1a5.e / 0xe;
          var _0x4c5f2b = _0x53f3d1.e / 0xe;
          var _0x437844 = _0x3ef1a5.c;
          var _0x5ae3f2 = _0x53f3d1.c;
          if (!_0x49573f || !_0x4c5f2b) {
            if (!_0x437844 || !_0x5ae3f2) {
              return new _0x4d2989(_0x58a5a0 / 0x0);
            }
            if (!_0x437844[0x0] || !_0x5ae3f2[0x0]) {
              return _0x5ae3f2[0x0] ? _0x53f3d1 : new _0x4d2989(_0x437844[0x0] ? _0x3ef1a5 : _0x58a5a0 * 0x0);
            }
          }
          _0x49573f = _0x2e81c9(_0x49573f);
          _0x4c5f2b = _0x2e81c9(_0x4c5f2b);
          _0x437844 = _0x437844.slice();
          if (_0x58a5a0 = _0x49573f - _0x4c5f2b) {
            if (_0x58a5a0 > 0x0) {
              _0x4c5f2b = _0x49573f;
              _0x1fa46c = _0x5ae3f2;
            } else {
              _0x58a5a0 = -_0x58a5a0;
              _0x1fa46c = _0x437844;
            }
            _0x1fa46c.reverse();
            for (; _0x58a5a0--; _0x1fa46c.push(0x0)) {
              ;
            }
            _0x1fa46c.reverse();
          }
          _0x58a5a0 = _0x437844.length;
          _0x346595 = _0x5ae3f2.length;
          if (_0x58a5a0 - _0x346595 < 0x0) {
            _0x1fa46c = _0x5ae3f2;
            _0x5ae3f2 = _0x437844;
            _0x437844 = _0x1fa46c;
            _0x346595 = _0x58a5a0;
          }
          for (_0x58a5a0 = 0x0; _0x346595;) {
            _0x58a5a0 = (_0x437844[--_0x346595] = _0x437844[_0x346595] + _0x5ae3f2[_0x346595] + _0x58a5a0) / 0x5af3107a4000 | 0x0;
            _0x437844[_0x346595] = 0x5af3107a4000 === _0x437844[_0x346595] ? 0x0 : _0x437844[_0x346595] % 0x5af3107a4000;
          }
          if (_0x58a5a0) {
            _0x437844 = [_0x58a5a0].concat(_0x437844);
            ++_0x4c5f2b;
          }
          return _0x537388(_0x53f3d1, _0x437844, _0x4c5f2b);
        };
        _0x4db8ff.precision = _0x4db8ff.sd = function (_0x545fa0, _0x3a447c) {
          var _0xeacef4;
          var _0x1c3d1d;
          var _0x259179;
          var _0x4abcb3 = this;
          if (_0x545fa0 != null && _0x545fa0 !== !!_0x545fa0) {
            _0x30b9f2(_0x545fa0, 0x1, 0x3b9aca00);
            if (_0x3a447c == null) {
              _0x3a447c = _0x485e09;
            } else {
              _0x30b9f2(_0x3a447c, 0x0, 0x8);
            }
            return _0x449e5c(new _0x4d2989(_0x4abcb3), _0x545fa0, _0x3a447c);
          }
          if (!(_0xeacef4 = _0x4abcb3.c)) {
            return null;
          }
          _0x259179 = _0xeacef4.length - 0x1;
          _0x1c3d1d = _0x259179 * 0xe + 0x1;
          if (_0x259179 = _0xeacef4[_0x259179]) {
            for (; _0x259179 % 0xa == 0x0; _0x259179 /= 0xa, _0x1c3d1d--) {
              ;
            }
            for (_0x259179 = _0xeacef4[0x0]; _0x259179 >= 0xa; _0x259179 /= 0xa, _0x1c3d1d++) {
              ;
            }
          }
          if (_0x545fa0 && _0x4abcb3.e + 0x1 > _0x1c3d1d) {
            _0x1c3d1d = _0x4abcb3.e + 0x1;
          }
          return _0x1c3d1d;
        };
        _0x4db8ff.shiftedBy = function (_0x4febdb) {
          _0x30b9f2(_0x4febdb, -0x1fffffffffffff, 0x1fffffffffffff);
          return this.times('1e' + _0x4febdb);
        };
        _0x4db8ff.squareRoot = _0x4db8ff.sqrt = function () {
          var _0x961c7a;
          var _0x30dbc1;
          var _0x54908c;
          var _0x36f132;
          var _0x41dedd;
          var _0x46d8ab = this;
          var _0x2e55fa = _0x46d8ab.c;
          var _0x391cdf = _0x46d8ab.s;
          var _0xfcbb81 = _0x46d8ab.e;
          var _0x29b175 = _0x5b9ac3 + 0x4;
          var _0x1c7243 = new _0x4d2989('0.5');
          if (_0x391cdf !== 0x1 || !_0x2e55fa || !_0x2e55fa[0x0]) {
            return new _0x4d2989(!_0x391cdf || _0x391cdf < 0x0 && (!_0x2e55fa || _0x2e55fa[0x0]) ? NaN : _0x2e55fa ? _0x46d8ab : Infinity);
          }
          _0x391cdf = Math.sqrt(+_0x4c1ba0(_0x46d8ab));
          if (_0x391cdf == 0x0 || _0x391cdf == Infinity) {
            _0x30dbc1 = _0x4c39d4(_0x2e55fa);
            if ((_0x30dbc1.length + _0xfcbb81) % 0x2 == 0x0) {
              _0x30dbc1 += '0';
            }
            _0x391cdf = Math.sqrt(+_0x30dbc1);
            _0xfcbb81 = _0x2e81c9((_0xfcbb81 + 0x1) / 0x2) - (_0xfcbb81 < 0x0 || _0xfcbb81 % 0x2);
            if (_0x391cdf == Infinity) {
              _0x30dbc1 = '5e' + _0xfcbb81;
            } else {
              _0x30dbc1 = _0x391cdf.toExponential();
              _0x30dbc1 = _0x30dbc1.slice(0x0, _0x30dbc1.indexOf('e') + 0x1) + _0xfcbb81;
            }
            _0x54908c = new _0x4d2989(_0x30dbc1);
          } else {
            _0x54908c = new _0x4d2989(_0x391cdf + '');
          }
          if (_0x54908c.c[0x0]) {
            _0xfcbb81 = _0x54908c.e;
            _0x391cdf = _0xfcbb81 + _0x29b175;
            if (_0x391cdf < 0x3) {
              _0x391cdf = 0x0;
            }
            for (;;) {
              _0x41dedd = _0x54908c;
              _0x54908c = _0x1c7243.times(_0x41dedd.plus(_0x55b9ab(_0x46d8ab, _0x41dedd, _0x29b175, 0x1)));
              if (_0x4c39d4(_0x41dedd.c).slice(0x0, _0x391cdf) === (_0x30dbc1 = _0x4c39d4(_0x54908c.c)).slice(0x0, _0x391cdf)) {
                if (_0x54908c.e < _0xfcbb81) {
                  --_0x391cdf;
                }
                _0x30dbc1 = _0x30dbc1.slice(_0x391cdf - 0x3, _0x391cdf + 0x1);
                if (_0x30dbc1 == "9999" || !_0x36f132 && _0x30dbc1 == "4999") {
                  if (!_0x36f132) {
                    _0x449e5c(_0x41dedd, _0x41dedd.e + _0x5b9ac3 + 0x2, 0x0);
                    if (_0x41dedd.times(_0x41dedd).eq(_0x46d8ab)) {
                      _0x54908c = _0x41dedd;
                      break;
                    }
                  }
                  _0x29b175 += 0x4;
                  _0x391cdf += 0x4;
                  _0x36f132 = 0x1;
                } else {
                  if (!+_0x30dbc1 || !+_0x30dbc1.slice(0x1) && _0x30dbc1.charAt(0x0) == '5') {
                    _0x449e5c(_0x54908c, _0x54908c.e + _0x5b9ac3 + 0x2, 0x1);
                    _0x961c7a = !_0x54908c.times(_0x54908c).eq(_0x46d8ab);
                  }
                  break;
                }
              }
            }
          }
          return _0x449e5c(_0x54908c, _0x54908c.e + _0x5b9ac3 + 0x1, _0x485e09, _0x961c7a);
        };
        _0x4db8ff.toExponential = function (_0x49ad9c, _0x4a988c) {
          if (_0x49ad9c != null) {
            _0x30b9f2(_0x49ad9c, 0x0, 0x3b9aca00);
            _0x49ad9c++;
          }
          return _0xb6b80c(this, _0x49ad9c, _0x4a988c, 0x1);
        };
        _0x4db8ff.toFixed = function (_0x199274, _0x597a94) {
          if (_0x199274 != null) {
            _0x30b9f2(_0x199274, 0x0, 0x3b9aca00);
            _0x199274 = _0x199274 + this.e + 0x1;
          }
          return _0xb6b80c(this, _0x199274, _0x597a94);
        };
        _0x4db8ff.toFormat = function (_0x2cb5e2, _0x9f8fc7, _0x504372) {
          var _0x198702;
          var _0x419fcf = this;
          if (_0x504372 == null) {
            if (_0x2cb5e2 != null && _0x9f8fc7 && typeof _0x9f8fc7 == "object") {
              _0x504372 = _0x9f8fc7;
              _0x9f8fc7 = null;
            } else {
              if (_0x2cb5e2 && typeof _0x2cb5e2 == "object") {
                _0x504372 = _0x2cb5e2;
                _0x2cb5e2 = _0x9f8fc7 = null;
              } else {
                _0x504372 = _0x2c96dc;
              }
            }
          } else {
            if (typeof _0x504372 != "object") {
              throw Error("[BigNumber Error] Argument not an object: " + _0x504372);
            }
          }
          _0x198702 = _0x419fcf.toFixed(_0x2cb5e2, _0x9f8fc7);
          if (_0x419fcf.c) {
            var _0x1734ca;
            var _0x56863d = _0x198702.split('.');
            var _0x3b504e = +_0x504372.groupSize;
            var _0x1c680c = +_0x504372.secondaryGroupSize;
            var _0x455d6e = _0x504372.groupSeparator || '';
            var _0x2099e8 = _0x56863d[0x0];
            var _0x13e121 = _0x56863d[0x1];
            var _0x30f738 = _0x419fcf.s < 0x0;
            var _0x3c26c2 = _0x30f738 ? _0x2099e8.slice(0x1) : _0x2099e8;
            var _0x60f477 = _0x3c26c2.length;
            if (_0x1c680c) {
              _0x1734ca = _0x3b504e;
              _0x3b504e = _0x1c680c;
              _0x1c680c = _0x1734ca;
              _0x60f477 -= _0x1734ca;
            }
            if (_0x3b504e > 0x0 && _0x60f477 > 0x0) {
              _0x1734ca = _0x60f477 % _0x3b504e || _0x3b504e;
              _0x2099e8 = _0x3c26c2.substr(0x0, _0x1734ca);
              for (; _0x1734ca < _0x60f477; _0x1734ca += _0x3b504e) {
                _0x2099e8 += _0x455d6e + _0x3c26c2.substr(_0x1734ca, _0x3b504e);
              }
              if (_0x1c680c > 0x0) {
                _0x2099e8 += _0x455d6e + _0x3c26c2.slice(_0x1734ca);
              }
              if (_0x30f738) {
                _0x2099e8 = '-' + _0x2099e8;
              }
            }
            _0x198702 = _0x13e121 ? _0x2099e8 + (_0x504372.decimalSeparator || '') + ((_0x1c680c = +_0x504372.fractionGroupSize) ? _0x13e121.replace(new RegExp("\\d{" + _0x1c680c + "}\\B", 'g'), '$&' + (_0x504372.fractionGroupSeparator || '')) : _0x13e121) : _0x2099e8;
          }
          return (_0x504372.prefix || '') + _0x198702 + (_0x504372.suffix || '');
        };
        _0x4db8ff.toFraction = function (_0x328910) {
          var _0x1e1156;
          var _0x559d61;
          var _0x331d17;
          var _0x5417c3;
          var _0x3c1ddf;
          var _0x5c8719;
          var _0x2b808e;
          var _0x571a06;
          var _0x49b893;
          var _0x3d864a;
          var _0x3cd58e;
          var _0x25800d;
          var _0x31ba21 = this;
          var _0x42e264 = _0x31ba21.c;
          if (_0x328910 != null) {
            _0x2b808e = new _0x4d2989(_0x328910);
            if (!_0x2b808e.isInteger() && (_0x2b808e.c || _0x2b808e.s !== 0x1) || _0x2b808e.lt(_0x36383b)) {
              throw Error("[BigNumber Error] Argument " + (_0x2b808e.isInteger() ? "out of range: " : "not an integer: ") + _0x4c1ba0(_0x2b808e));
            }
          }
          if (!_0x42e264) {
            return new _0x4d2989(_0x31ba21);
          }
          _0x1e1156 = new _0x4d2989(_0x36383b);
          _0x49b893 = _0x559d61 = new _0x4d2989(_0x36383b);
          _0x331d17 = _0x571a06 = new _0x4d2989(_0x36383b);
          _0x25800d = _0x4c39d4(_0x42e264);
          _0x3c1ddf = _0x1e1156.e = _0x25800d.length - _0x31ba21.e - 0x1;
          _0x1e1156.c[0x0] = _0x5afd57[(_0x5c8719 = _0x3c1ddf % 0xe) < 0x0 ? 0xe + _0x5c8719 : _0x5c8719];
          _0x328910 = !_0x328910 || _0x2b808e.comparedTo(_0x1e1156) > 0x0 ? _0x3c1ddf > 0x0 ? _0x1e1156 : _0x49b893 : _0x2b808e;
          _0x5c8719 = _0x36a387;
          _0x36a387 = Infinity;
          _0x2b808e = new _0x4d2989(_0x25800d);
          _0x571a06.c[0x0] = 0x0;
          for (;;) {
            _0x3d864a = _0x55b9ab(_0x2b808e, _0x1e1156, 0x0, 0x1);
            _0x5417c3 = _0x559d61.plus(_0x3d864a.times(_0x331d17));
            if (_0x5417c3.comparedTo(_0x328910) == 0x1) {
              break;
            }
            _0x559d61 = _0x331d17;
            _0x331d17 = _0x5417c3;
            _0x49b893 = _0x571a06.plus(_0x3d864a.times(_0x5417c3 = _0x49b893));
            _0x571a06 = _0x5417c3;
            _0x1e1156 = _0x2b808e.minus(_0x3d864a.times(_0x5417c3 = _0x1e1156));
            _0x2b808e = _0x5417c3;
          }
          _0x5417c3 = _0x55b9ab(_0x328910.minus(_0x559d61), _0x331d17, 0x0, 0x1);
          _0x571a06 = _0x571a06.plus(_0x5417c3.times(_0x49b893));
          _0x559d61 = _0x559d61.plus(_0x5417c3.times(_0x331d17));
          _0x571a06.s = _0x49b893.s = _0x31ba21.s;
          _0x3c1ddf = _0x3c1ddf * 0x2;
          _0x3cd58e = _0x55b9ab(_0x49b893, _0x331d17, _0x3c1ddf, _0x485e09).minus(_0x31ba21).abs().comparedTo(_0x55b9ab(_0x571a06, _0x559d61, _0x3c1ddf, _0x485e09).minus(_0x31ba21).abs()) < 0x1 ? [_0x49b893, _0x331d17] : [_0x571a06, _0x559d61];
          _0x36a387 = _0x5c8719;
          return _0x3cd58e;
        };
        _0x4db8ff.toNumber = function () {
          return +_0x4c1ba0(this);
        };
        _0x4db8ff.toPrecision = function (_0x250950, _0x3a0b8f) {
          if (_0x250950 != null) {
            _0x30b9f2(_0x250950, 0x1, 0x3b9aca00);
          }
          return _0xb6b80c(this, _0x250950, _0x3a0b8f, 0x2);
        };
        _0x4db8ff.toString = function (_0x3007bc) {
          var _0xa72421;
          var _0x4447ab = this;
          var _0x1941a2 = _0x4447ab.s;
          var _0x5fa7e6 = _0x4447ab.e;
          if (_0x5fa7e6 === null) {
            if (_0x1941a2) {
              _0xa72421 = 'Infinity';
              if (_0x1941a2 < 0x0) {
                _0xa72421 = '-' + _0xa72421;
              }
            } else {
              _0xa72421 = "NaN";
            }
          } else {
            if (_0x3007bc == null) {
              _0xa72421 = _0x5fa7e6 <= _0x3eb3e3 || _0x5fa7e6 >= _0x3993f ? _0x1fa5df(_0x4c39d4(_0x4447ab.c), _0x5fa7e6) : _0x27ec1c(_0x4c39d4(_0x4447ab.c), _0x5fa7e6, '0');
            } else {
              if (_0x3007bc === 0xa && _0x3dc1ca) {
                _0x4447ab = _0x449e5c(new _0x4d2989(_0x4447ab), _0x5b9ac3 + _0x5fa7e6 + 0x1, _0x485e09);
                _0xa72421 = _0x27ec1c(_0x4c39d4(_0x4447ab.c), _0x4447ab.e, '0');
              } else {
                _0x30b9f2(_0x3007bc, 0x2, _0x1f3459.length, "Base");
                _0xa72421 = _0x55b462(_0x27ec1c(_0x4c39d4(_0x4447ab.c), _0x5fa7e6, '0'), 0xa, _0x3007bc, _0x1941a2, true);
              }
            }
            if (_0x1941a2 < 0x0 && _0x4447ab.c[0x0]) {
              _0xa72421 = '-' + _0xa72421;
            }
          }
          return _0xa72421;
        };
        _0x4db8ff.valueOf = _0x4db8ff.toJSON = function () {
          return _0x4c1ba0(this);
        };
        _0x4db8ff._isBigNumber = true;
        if (_0x5a2875 != null) {
          _0x4d2989.set(_0x5a2875);
        }
        return _0x4d2989;
      }
      function _0x2e81c9(_0x100a44) {
        var _0x4a0bd2 = _0x100a44 | 0x0;
        return _0x100a44 > 0x0 || _0x100a44 === _0x4a0bd2 ? _0x4a0bd2 : _0x4a0bd2 - 0x1;
      }
      function _0x4c39d4(_0xe39a29) {
        var _0x2601d4;
        var _0x176495;
        var _0x4646f2 = 0x1;
        var _0x39e457 = _0xe39a29.length;
        var _0x4224da = _0xe39a29[0x0] + '';
        for (; _0x4646f2 < _0x39e457;) {
          _0x2601d4 = _0xe39a29[_0x4646f2++] + '';
          _0x176495 = 0xe - _0x2601d4.length;
          for (; _0x176495--; _0x2601d4 = '0' + _0x2601d4) {
            ;
          }
          _0x4224da += _0x2601d4;
        }
        for (_0x39e457 = _0x4224da.length; _0x4224da.charCodeAt(--_0x39e457) === 0x30;) {
          ;
        }
        return _0x4224da.slice(0x0, _0x39e457 + 0x1 || 0x1);
      }
      function _0x7e2edd(_0x524e90, _0x366e28) {
        var _0x2e2e48;
        var _0x3dd936;
        var _0x146edc = _0x524e90.c;
        var _0x4bbc8a = _0x366e28.c;
        var _0x23cdc7 = _0x524e90.s;
        var _0x145d34 = _0x366e28.s;
        var _0x3bcce7 = _0x524e90.e;
        var _0x420bd3 = _0x366e28.e;
        if (!_0x23cdc7 || !_0x145d34) {
          return null;
        }
        _0x2e2e48 = _0x146edc && !_0x146edc[0x0];
        _0x3dd936 = _0x4bbc8a && !_0x4bbc8a[0x0];
        if (_0x2e2e48 || _0x3dd936) {
          return _0x2e2e48 ? _0x3dd936 ? 0x0 : -_0x145d34 : _0x23cdc7;
        }
        if (_0x23cdc7 != _0x145d34) {
          return _0x23cdc7;
        }
        _0x2e2e48 = _0x23cdc7 < 0x0;
        _0x3dd936 = _0x3bcce7 == _0x420bd3;
        if (!_0x146edc || !_0x4bbc8a) {
          return _0x3dd936 ? 0x0 : !_0x146edc ^ _0x2e2e48 ? 0x1 : -0x1;
        }
        if (!_0x3dd936) {
          return _0x3bcce7 > _0x420bd3 ^ _0x2e2e48 ? 0x1 : -0x1;
        }
        _0x145d34 = (_0x3bcce7 = _0x146edc.length) < (_0x420bd3 = _0x4bbc8a.length) ? _0x3bcce7 : _0x420bd3;
        for (_0x23cdc7 = 0x0; _0x23cdc7 < _0x145d34; _0x23cdc7++) {
          if (_0x146edc[_0x23cdc7] != _0x4bbc8a[_0x23cdc7]) {
            return _0x146edc[_0x23cdc7] > _0x4bbc8a[_0x23cdc7] ^ _0x2e2e48 ? 0x1 : -0x1;
          }
        }
        return _0x3bcce7 == _0x420bd3 ? 0x0 : _0x3bcce7 > _0x420bd3 ^ _0x2e2e48 ? 0x1 : -0x1;
      }
      function _0x30b9f2(_0x4399d7, _0x30015a, _0x73a203, _0x392384) {
        if (_0x4399d7 < _0x30015a || _0x4399d7 > _0x73a203 || _0x4399d7 !== _0x1df4d6(_0x4399d7)) {
          throw Error("[BigNumber Error] " + (_0x392384 || "Argument") + (typeof _0x4399d7 == "number" ? _0x4399d7 < _0x30015a || _0x4399d7 > _0x73a203 ? " out of range: " : " not an integer: " : " not a primitive number: ") + String(_0x4399d7));
        }
      }
      function _0x52805f(_0x269173) {
        var _0x496c20 = _0x269173.c.length - 0x1;
        return _0x2e81c9(_0x269173.e / 0xe) == _0x496c20 && _0x269173.c[_0x496c20] % 0x2 != 0x0;
      }
      function _0x1fa5df(_0x4c41d3, _0x137fed) {
        return (_0x4c41d3.length > 0x1 ? _0x4c41d3.charAt(0x0) + '.' + _0x4c41d3.slice(0x1) : _0x4c41d3) + (_0x137fed < 0x0 ? 'e' : 'e+') + _0x137fed;
      }
      function _0x27ec1c(_0x230ce4, _0x579c89, _0x579ea9) {
        var _0x56016c;
        var _0x2c42b0;
        if (_0x579c89 < 0x0) {
          for (_0x2c42b0 = _0x579ea9 + '.'; ++_0x579c89; _0x2c42b0 += _0x579ea9) {
            ;
          }
          _0x230ce4 = _0x2c42b0 + _0x230ce4;
        } else {
          _0x56016c = _0x230ce4.length;
          if (++_0x579c89 > _0x56016c) {
            _0x2c42b0 = _0x579ea9;
            for (_0x579c89 -= _0x56016c; --_0x579c89; _0x2c42b0 += _0x579ea9) {
              ;
            }
            _0x230ce4 += _0x2c42b0;
          } else {
            if (_0x579c89 < _0x56016c) {
              _0x230ce4 = _0x230ce4.slice(0x0, _0x579c89) + '.' + _0x230ce4.slice(_0x579c89);
            }
          }
        }
        return _0x230ce4;
      }
      _0x1cab43 = _0x5fc2c9();
      _0x1cab43['default'] = _0x1cab43.BigNumber = _0x1cab43;
      if (typeof define == "function" && define.amd) {
        define(function () {
          return _0x1cab43;
        });
      } else {
        if (typeof _0x46ab5f < 'u' && _0x46ab5f.exports) {
          _0x46ab5f.exports = _0x1cab43;
        } else {
          if (!_0x34049f) {
            _0x34049f = typeof self < 'u' && self ? self : window;
          }
          _0x34049f.BigNumber = _0x1cab43;
        }
      }
    })(_0x5099bb);
  });
  var ko = y((_0x56b143, _0x1aed56) => {
    var _0x24ba35 = AS();
    (function () {
      var _0x4296b1 = /[\\\"\x00-\x1f\x7f-\x9f\u00ad\u0600-\u0604\u070f\u17b4\u17b5\u200c-\u200f\u2028-\u202f\u2060-\u206f\ufeff\ufff0-\uffff]/g;
      var _0x19e66d;
      var _0x4566a7;
      var _0x857d69 = {
        "\b": "\\b",
        "\t": "\\t",
        "\n": "\\n",
        "\f": "\\f",
        "\r": "\\r",
        "\"": "\\\"",
        "\\": "\\\\"
      };
      var _0x3350e8;
      function _0x36b00a(_0x5fbfec) {
        _0x4296b1.lastIndex = 0x0;
        return _0x4296b1.test(_0x5fbfec) ? "\"" + _0x5fbfec.replace(_0x4296b1, function (_0x4b4fcc) {
          var _0x2aa445 = _0x857d69[_0x4b4fcc];
          return typeof _0x2aa445 === "string" ? _0x2aa445 : "\\u" + ("0000" + _0x4b4fcc.charCodeAt(0x0).toString(0x10)).slice(-0x4);
        }) + "\"" : "\"" + _0x5fbfec + "\"";
      }
      function _0x21874e(_0x1d6113, _0x4f8642) {
        var _0xbe701a;
        var _0x348388;
        var _0x4f0a3e;
        var _0x2bff02;
        var _0x2a29cd = _0x19e66d;
        var _0x359abe;
        var _0x584a8d = _0x4f8642[_0x1d6113];
        var _0x3e2507 = _0x584a8d != null && (_0x584a8d instanceof _0x24ba35 || _0x24ba35.isBigNumber(_0x584a8d));
        if (_0x584a8d && typeof _0x584a8d === 'object' && typeof _0x584a8d.toJSON === "function") {
          _0x584a8d = _0x584a8d.toJSON(_0x1d6113);
        }
        if (typeof _0x3350e8 === "function") {
          _0x584a8d = _0x3350e8.call(_0x4f8642, _0x1d6113, _0x584a8d);
        }
        switch (typeof _0x584a8d) {
          case "string":
            if (_0x3e2507) {
              return _0x584a8d;
            } else {
              return _0x36b00a(_0x584a8d);
            }
          case "number":
            return isFinite(_0x584a8d) ? String(_0x584a8d) : 'null';
          case "boolean":
          case "null":
          case "bigint":
            return String(_0x584a8d);
          case "object":
            if (!_0x584a8d) {
              return "null";
            }
            _0x19e66d += _0x4566a7;
            _0x359abe = [];
            if (Object.prototype.toString.apply(_0x584a8d) === "[object Array]") {
              _0x2bff02 = _0x584a8d.length;
              for (_0xbe701a = 0x0; _0xbe701a < _0x2bff02; _0xbe701a += 0x1) {
                _0x359abe[_0xbe701a] = _0x21874e(_0xbe701a, _0x584a8d) || "null";
              }
              _0x4f0a3e = _0x359abe.length === 0x0 ? '[]' : _0x19e66d ? "[\n" + _0x19e66d + _0x359abe.join(",\n" + _0x19e66d) + "\n" + _0x2a29cd + ']' : '[' + _0x359abe.join(',') + ']';
              _0x19e66d = _0x2a29cd;
              return _0x4f0a3e;
            }
            if (_0x3350e8 && typeof _0x3350e8 === "object") {
              _0x2bff02 = _0x3350e8.length;
              for (_0xbe701a = 0x0; _0xbe701a < _0x2bff02; _0xbe701a += 0x1) {
                if (typeof _0x3350e8[_0xbe701a] === 'string') {
                  _0x348388 = _0x3350e8[_0xbe701a];
                  _0x4f0a3e = _0x21874e(_0x348388, _0x584a8d);
                  if (_0x4f0a3e) {
                    _0x359abe.push(_0x36b00a(_0x348388) + (_0x19e66d ? ": " : ':') + _0x4f0a3e);
                  }
                }
              }
            } else {
              Object.keys(_0x584a8d).forEach(function (_0x4ddbdc) {
                var _0x592fef = _0x21874e(_0x4ddbdc, _0x584a8d);
                if (_0x592fef) {
                  _0x359abe.push(_0x36b00a(_0x4ddbdc) + (_0x19e66d ? ": " : ':') + _0x592fef);
                }
              });
            }
            _0x4f0a3e = _0x359abe.length === 0x0 ? '{}' : _0x19e66d ? "{\n" + _0x19e66d + _0x359abe.join(",\n" + _0x19e66d) + "\n" + _0x2a29cd + '}' : '{' + _0x359abe.join(',') + '}';
            _0x19e66d = _0x2a29cd;
            return _0x4f0a3e;
        }
      }
      if (typeof _0x56b143.stringify !== "function") {
        _0x56b143.stringify = function (_0x37b61c, _0x9c4379, _0x32aa2d) {
          var _0x499053;
          _0x19e66d = '';
          _0x4566a7 = '';
          if (typeof _0x32aa2d === 'number') {
            for (_0x499053 = 0x0; _0x499053 < _0x32aa2d; _0x499053 += 0x1) {
              _0x4566a7 += " ";
            }
          } else {
            if (typeof _0x32aa2d === "string") {
              _0x4566a7 = _0x32aa2d;
            }
          }
          _0x3350e8 = _0x9c4379;
          if (_0x9c4379 && typeof _0x9c4379 !== "function" && (typeof _0x9c4379 !== 'object' || typeof _0x9c4379.length !== "number")) {
            throw Error("JSON.stringify");
          }
          return _0x21874e('', {
            '': _0x37b61c
          });
        };
      }
    })();
  });
  var lo = y((_0x1cb2a9, _0x6a5adf) => {
    var _0x131091 = null;
    var _0x34d16b = /(?:_|\\u005[Ff])(?:_|\\u005[Ff])(?:p|\\u0070)(?:r|\\u0072)(?:o|\\u006[Ff])(?:t|\\u0074)(?:o|\\u006[Ff])(?:_|\\u005[Ff])(?:_|\\u005[Ff])/;
    var _0x6b0266 = /(?:c|\\u0063)(?:o|\\u006[Ff])(?:n|\\u006[Ee])(?:s|\\u0073)(?:t|\\u0074)(?:r|\\u0072)(?:u|\\u0075)(?:c|\\u0063)(?:t|\\u0074)(?:o|\\u006[Ff])(?:r|\\u0072)/;
    var _0x3eb5bb = function (_0x40465f) {
      var _0x171e07 = {
        'strict': false,
        'storeAsString': false,
        'alwaysParseAsBig': false,
        'useNativeBigInt': false,
        'protoAction': "error",
        'constructorAction': "error"
      };
      if (_0x40465f !== undefined && _0x40465f !== null) {
        if (_0x40465f.strict === true) {
          _0x171e07.strict = true;
        }
        if (_0x40465f.storeAsString === true) {
          _0x171e07.storeAsString = true;
        }
        _0x171e07.alwaysParseAsBig = _0x40465f.alwaysParseAsBig === true ? _0x40465f.alwaysParseAsBig : false;
        _0x171e07.useNativeBigInt = _0x40465f.useNativeBigInt === true ? _0x40465f.useNativeBigInt : false;
        if (typeof _0x40465f.constructorAction < 'u') {
          if (_0x40465f.constructorAction === "error" || _0x40465f.constructorAction === "ignore" || _0x40465f.constructorAction === "preserve") {
            _0x171e07.constructorAction = _0x40465f.constructorAction;
          } else {
            throw Error("Incorrect value for constructorAction option, must be \"error\", \"ignore\" or undefined but passed " + _0x40465f.constructorAction);
          }
        }
        if (typeof _0x40465f.protoAction < 'u') {
          if (_0x40465f.protoAction === "error" || _0x40465f.protoAction === "ignore" || _0x40465f.protoAction === 'preserve') {
            _0x171e07.protoAction = _0x40465f.protoAction;
          } else {
            throw Error("Incorrect value for protoAction option, must be \"error\", \"ignore\" or undefined but passed " + _0x40465f.protoAction);
          }
        }
      }
      var _0x28a60e;
      var _0x4df9bf;
      var _0x154824 = {
        "\"": "\"",
        "\\": "\\",
        '/': '/',
        'b': "\b",
        'f': "\f",
        'n': "\n",
        'r': "\r",
        't': "\t"
      };
      var _0x1757d6;
      var _0x526b92 = function (_0xb78059) {
        throw {
          'name': "SyntaxError",
          'message': _0xb78059,
          'at': _0x28a60e,
          'text': _0x1757d6
        };
      };
      var _0x49c85e = function (_0x284270) {
        if (_0x284270 && _0x284270 !== _0x4df9bf) {
          _0x526b92("Expected '" + _0x284270 + "' instead of '" + _0x4df9bf + "'");
        }
        _0x4df9bf = _0x1757d6.charAt(_0x28a60e);
        _0x28a60e += 0x1;
        return _0x4df9bf;
      };
      var _0x5d711b = function () {
        var _0x454304;
        var _0x6d8721 = '';
        if (_0x4df9bf === '-') {
          _0x6d8721 = '-';
          _0x49c85e('-');
        }
        while (_0x4df9bf >= '0' && _0x4df9bf <= '9') {
          _0x6d8721 += _0x4df9bf;
          _0x49c85e();
        }
        if (_0x4df9bf === '.') {
          _0x6d8721 += '.';
          while (_0x49c85e() && _0x4df9bf >= '0' && _0x4df9bf <= '9') {
            _0x6d8721 += _0x4df9bf;
          }
        }
        if (_0x4df9bf === 'e' || _0x4df9bf === 'E') {
          _0x6d8721 += _0x4df9bf;
          _0x49c85e();
          if (_0x4df9bf === '-' || _0x4df9bf === '+') {
            _0x6d8721 += _0x4df9bf;
            _0x49c85e();
          }
          while (_0x4df9bf >= '0' && _0x4df9bf <= '9') {
            _0x6d8721 += _0x4df9bf;
            _0x49c85e();
          }
        }
        _0x454304 = +_0x6d8721;
        if (!isFinite(_0x454304)) {
          _0x526b92("Bad number");
        } else {
          if (_0x131091 == null) {
            _0x131091 = AS();
          }
          if (_0x6d8721.length > 0xf) {
            return new _0x131091(_0x6d8721);
          } else {
            return _0x454304;
          }
        }
      };
      var _0x55558e = function () {
        var _0x4fb810;
        var _0x3ae8cd;
        var _0x2d796b = '';
        var _0x21e05a;
        if (_0x4df9bf === "\"") {
          var _0x48d662 = _0x28a60e;
          while (_0x49c85e()) {
            if (_0x4df9bf === "\"") {
              if (_0x28a60e - 0x1 > _0x48d662) {
                _0x2d796b += _0x1757d6.substring(_0x48d662, _0x28a60e - 0x1);
              }
              _0x49c85e();
              return _0x2d796b;
            }
            if (_0x4df9bf === "\\") {
              if (_0x28a60e - 0x1 > _0x48d662) {
                _0x2d796b += _0x1757d6.substring(_0x48d662, _0x28a60e - 0x1);
              }
              _0x49c85e();
              if (_0x4df9bf === 'u') {
                _0x21e05a = 0x0;
                for (_0x3ae8cd = 0x0; _0x3ae8cd < 0x4; _0x3ae8cd += 0x1) {
                  _0x4fb810 = parseInt(_0x49c85e(), 0x10);
                  if (!isFinite(_0x4fb810)) {
                    break;
                  }
                  _0x21e05a = _0x21e05a * 0x10 + _0x4fb810;
                }
                _0x2d796b += String.fromCharCode(_0x21e05a);
              } else {
                if (typeof _0x154824[_0x4df9bf] === 'string') {
                  _0x2d796b += _0x154824[_0x4df9bf];
                } else {
                  break;
                }
              }
              _0x48d662 = _0x28a60e;
            }
          }
        }
        _0x526b92("Bad string");
      };
      var _0x4097ae = function () {
        while (_0x4df9bf && _0x4df9bf <= " ") {
          _0x49c85e();
        }
      };
      var _0x153c0c = function () {
        switch (_0x4df9bf) {
          case 't':
            _0x49c85e('t');
            _0x49c85e('r');
            _0x49c85e('u');
            _0x49c85e('e');
            return true;
          case 'f':
            _0x49c85e('f');
            _0x49c85e('a');
            _0x49c85e('l');
            _0x49c85e('s');
            _0x49c85e('e');
            return false;
          case 'n':
            _0x49c85e('n');
            _0x49c85e('u');
            _0x49c85e('l');
            _0x49c85e('l');
            return null;
        }
        _0x526b92("Unexpected '" + _0x4df9bf + "'");
      };
      var _0x222250;
      var _0x314bb4 = function () {
        var _0x4733d8 = [];
        if (_0x4df9bf === '[') {
          _0x49c85e('[');
          _0x4097ae();
          if (_0x4df9bf === ']') {
            _0x49c85e(']');
            return _0x4733d8;
          }
          while (_0x4df9bf) {
            _0x4733d8.push(_0x222250());
            _0x4097ae();
            if (_0x4df9bf === ']') {
              _0x49c85e(']');
              return _0x4733d8;
            }
            _0x49c85e(',');
            _0x4097ae();
          }
        }
        _0x526b92("Bad array");
      };
      var _0x5257e5 = function () {
        var _0x59cb58;
        var _0x196b7f = Object.create(null);
        if (_0x4df9bf === '{') {
          _0x49c85e('{');
          _0x4097ae();
          if (_0x4df9bf === '}') {
            _0x49c85e('}');
            return _0x196b7f;
          }
          while (_0x4df9bf) {
            _0x59cb58 = _0x55558e();
            _0x4097ae();
            _0x49c85e(':');
            if (false && Object.hasOwnProperty.call(_0x196b7f, _0x59cb58)) {
              _0x526b92("Duplicate key \"" + _0x59cb58 + "\"");
            }
            if (_0x34d16b.test(_0x59cb58) === true) {
              _0x526b92("Object contains forbidden prototype property");
            } else {
              if (_0x6b0266.test(_0x59cb58) === true) {
                _0x526b92("Object contains forbidden constructor property");
              } else {
                _0x196b7f[_0x59cb58] = _0x222250();
              }
            }
            _0x4097ae();
            if (_0x4df9bf === '}') {
              _0x49c85e('}');
              return _0x196b7f;
            }
            _0x49c85e(',');
            _0x4097ae();
          }
        }
        _0x526b92("Bad object");
      };
      _0x222250 = function () {
        _0x4097ae();
        switch (_0x4df9bf) {
          case '{':
            return _0x5257e5();
          case '[':
            return _0x314bb4();
          case "\"":
            return _0x55558e();
          case '-':
            return _0x5d711b();
          default:
            return _0x4df9bf >= '0' && _0x4df9bf <= '9' ? _0x5d711b() : _0x153c0c();
        }
      };
      return function (_0x1edee0, _0x1fb696) {
        var _0x43be31;
        _0x1757d6 = _0x1edee0 + '';
        _0x28a60e = 0x0;
        _0x4df9bf = " ";
        _0x43be31 = _0x222250();
        _0x4097ae();
        if (_0x4df9bf) {
          _0x526b92("Syntax error");
        }
        return typeof _0x1fb696 === "function" ? function _0x3655e2(_0x212e2d, _0x54494b) {
          var _0x7d132;
          var _0x46b4cf = _0x212e2d[_0x54494b];
          if (_0x46b4cf && typeof _0x46b4cf === "object") {
            Object.keys(_0x46b4cf).forEach(function (_0x42f845) {
              _0x7d132 = _0x3655e2(_0x46b4cf, _0x42f845);
              if (_0x7d132 !== undefined) {
                _0x46b4cf[_0x42f845] = _0x7d132;
              } else {
                delete _0x46b4cf[_0x42f845];
              }
            });
          }
          return _0x1fb696.call(_0x212e2d, _0x54494b, _0x46b4cf);
        }({
          '': _0x43be31
        }, '') : _0x43be31;
      };
    };
    _0x6a5adf.exports = _0x3eb5bb;
  });
  var co = y((_0x55a44d, _0x7123a3) => {
    var _0x118fae = ko().stringify;
    var _0x301dda = lo();
    _0x7123a3.exports = function (_0x28b012) {
      return {
        'parse': _0x301dda(_0x28b012),
        'stringify': _0x118fae
      };
    };
    _0x7123a3.exports.parse = _0x301dda();
    _0x7123a3.exports.stringify = _0x118fae;
  });
  var BS = y(_0x5a877b => {
    Object.defineProperty(_0x5a877b, "__esModule", {
      'value': true
    });
    _0x5a877b.GCE_LINUX_BIOS_PATHS = undefined;
    _0x5a877b.isGoogleCloudServerless = _0x371760;
    _0x5a877b.isGoogleComputeEngineLinux = _0x4b8a73;
    _0x5a877b.isGoogleComputeEngineMACAddress = _0x36cc5b;
    _0x5a877b.isGoogleComputeEngine = _0x191468;
    _0x5a877b.detectGCPResidency = _0x443447;
    var _0x24633c = e('fs');
    var _0x24e70f = e('os');
    _0x5a877b.GCE_LINUX_BIOS_PATHS = {
      'BIOS_DATE': "/sys/class/dmi/id/bios_date",
      'BIOS_VENDOR': "/sys/class/dmi/id/bios_vendor"
    };
    var _0x5459f1 = /^42:01/;
    function _0x371760() {
      return !!(process.env.CLOUD_RUN_JOB || process.env.FUNCTION_NAME || process.env.K_SERVICE);
    }
    function _0x4b8a73() {
      0x0;
      if (_0x24e70f.platform() !== "linux") {
        return false;
      }
      try {
        0x0;
        _0x24633c.statSync(_0x5a877b.GCE_LINUX_BIOS_PATHS.BIOS_DATE);
        0x0;
        let _0x5b26ea = _0x24633c.readFileSync(_0x5a877b.GCE_LINUX_BIOS_PATHS.BIOS_VENDOR, "utf8");
        return /Google/.test(_0x5b26ea);
      } catch {
        return false;
      }
    }
    function _0x36cc5b() {
      0x0;
      let _0x755ec6 = _0x24e70f.networkInterfaces();
      for (let _0x489617 of Object.values(_0x755ec6)) {
        if (!_0x489617) {
          continue;
        }
        for (let {
          mac: _0xbdb5f6
        } of _0x489617) if (_0x5459f1.test(_0xbdb5f6)) {
          return true;
        }
      }
      return false;
    }
    function _0x191468() {
      return _0x4b8a73() || _0x36cc5b();
    }
    function _0x443447() {
      return _0x371760() || _0x191468();
    }
  });
  var eo = y(_0x4fcba5 => {
    Object.defineProperty(_0x4fcba5, "__esModule", {
      'value': true
    });
    _0x4fcba5.Colours = undefined;
    class _0x206fbc {
      static ["isEnabled"](_0x137e4a) {
        return _0x137e4a && _0x137e4a.isTTY && (typeof _0x137e4a.getColorDepth === 'function' ? _0x137e4a.getColorDepth() > 0x2 : true);
      }
      static ["refresh"]() {
        _0x206fbc.enabled = _0x206fbc.isEnabled(process === null || process === undefined ? undefined : process.stderr);
        if (!this.enabled) {
          _0x206fbc.reset = '';
          _0x206fbc.bright = '';
          _0x206fbc.dim = '';
          _0x206fbc.red = '';
          _0x206fbc.green = '';
          _0x206fbc.yellow = '';
          _0x206fbc.blue = '';
          _0x206fbc.magenta = '';
          _0x206fbc.cyan = '';
          _0x206fbc.white = '';
          _0x206fbc.grey = '';
        } else {
          _0x206fbc.reset = "[0m";
          _0x206fbc.bright = "[1m";
          _0x206fbc.dim = "[2m";
          _0x206fbc.red = "[31m";
          _0x206fbc.green = "[32m";
          _0x206fbc.yellow = "[33m";
          _0x206fbc.blue = "[34m";
          _0x206fbc.magenta = "[35m";
          _0x206fbc.cyan = "[36m";
          _0x206fbc.white = "[37m";
          _0x206fbc.grey = "[90m";
        }
      }
    }
    _0x4fcba5.Colours = _0x206fbc;
    _0x206fbc.enabled = false;
    _0x206fbc.reset = '';
    _0x206fbc.bright = '';
    _0x206fbc.dim = '';
    _0x206fbc.red = '';
    _0x206fbc.green = '';
    _0x206fbc.yellow = '';
    _0x206fbc.blue = '';
    _0x206fbc.magenta = '';
    _0x206fbc.cyan = '';
    _0x206fbc.white = '';
    _0x206fbc.grey = '';
    _0x206fbc.refresh();
  });
  var Gt = y(_0x168bc9 => {
    var _0x11b8e6 = _0x168bc9 && _0x168bc9.__createBinding || (Object.create ? function (_0x2c26b9, _0x3819f5, _0xa39567, _0x1a20a3) {
      if (_0x1a20a3 === undefined) {
        _0x1a20a3 = _0xa39567;
      }
      var _0x2dce30 = Object.getOwnPropertyDescriptor(_0x3819f5, _0xa39567);
      if (!_0x2dce30 || ("get" in _0x2dce30 ? !_0x3819f5.__esModule : _0x2dce30.writable || _0x2dce30.configurable)) {
        _0x2dce30 = {
          'enumerable': true,
          'get': function () {
            return _0x3819f5[_0xa39567];
          }
        };
      }
      Object.defineProperty(_0x2c26b9, _0x1a20a3, _0x2dce30);
    } : function (_0x4805d0, _0x26dfc5, _0xb6990e, _0x3e15b3) {
      if (_0x3e15b3 === undefined) {
        _0x3e15b3 = _0xb6990e;
      }
      _0x4805d0[_0x3e15b3] = _0x26dfc5[_0xb6990e];
    });
    var _0x123eca = _0x168bc9 && _0x168bc9.__setModuleDefault || (Object.create ? function (_0x55facd, _0x49f61a) {
      Object.defineProperty(_0x55facd, 'default', {
        'enumerable': true,
        'value': _0x49f61a
      });
    } : function (_0x5d74d8, _0x7400a6) {
      _0x5d74d8["default"] = _0x7400a6;
    });
    var _0x23b581 = _0x168bc9 && _0x168bc9.__importStar || function () {
      var _0xf3ecb1 = function (_0x535fc4) {
        var _0x4567bd = function () {
          var _0x146e50 = true;
          return function (_0x9dd01a, _0x18cc1b) {
            var _0x5d9c9a = _0x146e50 ? function () {
              if (_0x18cc1b) {
                var _0xe73993 = _0x18cc1b.apply(_0x9dd01a, arguments);
                _0x18cc1b = null;
                return _0xe73993;
              }
            } : function () {};
            _0x146e50 = false;
            return _0x5d9c9a;
          };
        }();
        var _0x120362 = _0x4567bd(this, function () {
          var _0xef91be = function () {
            var _0x420ed1;
            try {
              _0x420ed1 = Function("return (function() {}.constructor(\"return this\")( ));")();
            } catch (_0x23fc29) {
              _0x420ed1 = window;
            }
            return _0x420ed1;
          };
          var _0x712858 = _0xef91be();
          var _0x16b919 = _0x712858.console = _0x712858.console || {};
          var _0xbebc8a = ['log', "warn", "info", "error", "exception", "table", "trace"];
          for (var _0x213bd6 = 0x0; _0x213bd6 < _0xbebc8a.length; _0x213bd6++) {
            var _0x26edb8 = _0x4567bd.constructor.prototype.bind(_0x4567bd);
            var _0xc569d8 = _0xbebc8a[_0x213bd6];
            var _0x5e075b = _0x16b919[_0xc569d8] || _0x26edb8;
            _0x26edb8.__proto__ = _0x4567bd.bind(_0x4567bd);
            _0x26edb8.toString = _0x5e075b.toString.bind(_0x5e075b);
            _0x16b919[_0xc569d8] = _0x26edb8;
          }
        });
        _0x120362();
        _0xf3ecb1 = Object.getOwnPropertyNames || function (_0xc64cbe) {
          var _0x9bfca1 = [];
          for (var _0x2e0dcb in _0xc64cbe) if (Object.prototype.hasOwnProperty.call(_0xc64cbe, _0x2e0dcb)) {
            _0x9bfca1[_0x9bfca1.length] = _0x2e0dcb;
          }
          return _0x9bfca1;
        };
        return _0xf3ecb1(_0x535fc4);
      };
      return function (_0x59736c) {
        if (_0x59736c && _0x59736c.__esModule) {
          return _0x59736c;
        }
        var _0x44c3d0 = {};
        if (_0x59736c != null) {
          var _0x243c30 = _0xf3ecb1(_0x59736c);
          for (var _0xaec6c = 0x0; _0xaec6c < _0x243c30.length; _0xaec6c++) {
            if (_0x243c30[_0xaec6c] !== 'default') {
              _0x11b8e6(_0x44c3d0, _0x59736c, _0x243c30[_0xaec6c]);
            }
          }
        }
        _0x123eca(_0x44c3d0, _0x59736c);
        return _0x44c3d0;
      };
    }();
    Object.defineProperty(_0x168bc9, "__esModule", {
      'value': true
    });
    _0x168bc9.env = _0x168bc9.DebugLogBackendBase = _0x168bc9.placeholder = _0x168bc9.AdhocDebugLogger = _0x168bc9.LogSeverity = undefined;
    _0x168bc9.getNodeBackend = _0x1128eb;
    _0x168bc9.getDebugBackend = _0x2447bc;
    _0x168bc9.getStructuredBackend = _0x51e82f;
    _0x168bc9.setBackend = _0x2fbfc1;
    _0x168bc9.log = _0x23eaca;
    var _0x3e6792 = e("events");
    var _0x31c45f = _0x23b581(e("process"));
    var _0x5c8025 = _0x23b581(e("util"));
    var _0x3aad6a = eo();
    var _0x357af2;
    (function (_0x2eb21c) {
      _0x2eb21c.DEFAULT = "DEFAULT";
      _0x2eb21c.DEBUG = 'DEBUG';
      _0x2eb21c.INFO = 'INFO';
      _0x2eb21c.WARNING = 'WARNING';
      _0x2eb21c.ERROR = "ERROR";
    })(_0x357af2 || (_0x168bc9.LogSeverity = _0x357af2 = {}));
    class _0x41725b extends _0x3e6792.EventEmitter {
      constructor(_0x1bfdb3, _0x163c82) {
        super();
        this.namespace = _0x1bfdb3;
        this.upstream = _0x163c82;
        this.func = Object.assign(this.invoke.bind(this), {
          'instance': this,
          'on': (_0x530d76, _0x2fbd0f) => this.on(_0x530d76, _0x2fbd0f)
        });
        this.func.debug = (..._0xec0166) => this.invokeSeverity(_0x357af2.DEBUG, ..._0xec0166);
        this.func.info = (..._0x1f0327) => this.invokeSeverity(_0x357af2.INFO, ..._0x1f0327);
        this.func.warn = (..._0x11cbb2) => this.invokeSeverity(_0x357af2.WARNING, ..._0x11cbb2);
        this.func.error = (..._0x2fc90d) => this.invokeSeverity(_0x357af2.ERROR, ..._0x2fc90d);
        this.func.sublog = _0x2afc94 => _0x23eaca(_0x2afc94, this.func);
      }
      ['invoke'](_0x49cb90, ..._0xfee18a) {
        if (this.upstream) {
          try {
            this.upstream(_0x49cb90, ..._0xfee18a);
          } catch (_0x3f61d8) {}
        }
        try {
          this.emit("log", _0x49cb90, _0xfee18a);
        } catch (_0x1ff4a6) {}
      }
      ["invokeSeverity"](_0x1e4b36, ..._0x20a081) {
        this.invoke({
          'severity': _0x1e4b36
        }, ..._0x20a081);
      }
    }
    _0x168bc9.AdhocDebugLogger = _0x41725b;
    _0x168bc9.placeholder = new _0x41725b('', () => {}).func;
    class _0x4f4953 {
      constructor() {
        var _0x73cf55;
        this.cached = new Map();
        this.filters = [];
        this.filtersSet = false;
        let _0x4cee63 = (_0x73cf55 = _0x31c45f.env[_0x168bc9.env.nodeEnables]) !== null && _0x73cf55 !== undefined ? _0x73cf55 : '*';
        if (_0x4cee63 === "all") {
          _0x4cee63 = '*';
        }
        this.filters = _0x4cee63.split(',');
      }
      ['log'](_0xfdc720, _0x4c88f1, ..._0x3c4183) {
        try {
          if (!this.filtersSet) {
            this.setFilters();
            this.filtersSet = true;
          }
          let _0x49b694 = this.cached.get(_0xfdc720);
          if (!_0x49b694) {
            _0x49b694 = this.makeLogger(_0xfdc720);
            this.cached.set(_0xfdc720, _0x49b694);
          }
          _0x49b694(_0x4c88f1, ..._0x3c4183);
        } catch (_0x118116) {
          console.error(_0x118116);
        }
      }
    }
    _0x168bc9.DebugLogBackendBase = _0x4f4953;
    class _0x1171d7 extends _0x4f4953 {
      constructor() {
        super(...arguments);
        this.enabledRegexp = /.*/g;
      }
      ["isEnabled"](_0x4cbecb) {
        return this.enabledRegexp.test(_0x4cbecb);
      }
      ["makeLogger"](_0x48852d) {
        if (!this.enabledRegexp.test(_0x48852d)) {
          return () => {};
        }
        return (_0x39b8ff, ..._0x135c58) => {
          var _0x5da5a6;
          let _0x1f2323 = '' + _0x3aad6a.Colours.green + _0x48852d + _0x3aad6a.Colours.reset;
          let _0x15c7f7 = '' + _0x3aad6a.Colours.yellow + _0x31c45f.pid + _0x3aad6a.Colours.reset;
          let _0x14fedc;
          switch (_0x39b8ff.severity) {
            case _0x357af2.ERROR:
              _0x14fedc = '' + _0x3aad6a.Colours.red + _0x39b8ff.severity + _0x3aad6a.Colours.reset;
              break;
            case _0x357af2.INFO:
              _0x14fedc = '' + _0x3aad6a.Colours.magenta + _0x39b8ff.severity + _0x3aad6a.Colours.reset;
              break;
            case _0x357af2.WARNING:
              _0x14fedc = '' + _0x3aad6a.Colours.yellow + _0x39b8ff.severity + _0x3aad6a.Colours.reset;
              break;
            default:
              _0x14fedc = (_0x5da5a6 = _0x39b8ff.severity) !== null && _0x5da5a6 !== undefined ? _0x5da5a6 : _0x357af2.DEFAULT;
              break;
          }
          let _0x410756 = _0x5c8025.formatWithOptions({
            'colors': _0x3aad6a.Colours.enabled
          }, ..._0x135c58);
          let _0x3c3b23 = Object.assign({}, _0x39b8ff);
          delete _0x3c3b23.severity;
          let _0x45199d = Object.getOwnPropertyNames(_0x3c3b23).length ? JSON.stringify(_0x3c3b23) : '';
          let _0x5d493d = _0x45199d ? '' + _0x3aad6a.Colours.grey + _0x45199d + _0x3aad6a.Colours.reset : '';
          console.error("%s [%s|%s] %s%s", _0x15c7f7, _0x1f2323, _0x14fedc, _0x410756, _0x45199d ? " " + _0x5d493d : '');
        };
      }
      ["setFilters"]() {
        let _0x21111c = this.filters.join(',').replace(/[|\\{}()[\]^$+?.]/g, "\\$&").replace(/\*/g, '.*').replace(/,/g, '$|^');
        this.enabledRegexp = new RegExp('^' + _0x21111c + '$', 'i');
      }
    }
    function _0x1128eb() {
      return new _0x1171d7();
    }
    class _0x52dbbb extends _0x4f4953 {
      constructor(_0x3f3394) {
        super();
        this.debugPkg = _0x3f3394;
      }
      ['makeLogger'](_0x5943fa) {
        let _0x1b9a14 = this.debugPkg(_0x5943fa);
        return (_0x53928d, ..._0x30b9ba) => {
          _0x1b9a14(_0x30b9ba[0x0], ..._0x30b9ba.slice(0x1));
        };
      }
      ["setFilters"]() {
        var _0x519eae;
        let _0x17c86f = (_0x519eae = _0x31c45f.env.NODE_DEBUG) !== null && _0x519eae !== undefined ? _0x519eae : '';
        _0x31c45f.env.NODE_DEBUG = '' + _0x17c86f + (_0x17c86f ? ',' : '') + this.filters.join(',');
      }
    }
    function _0x2447bc(_0x5a0f81) {
      return new _0x52dbbb(_0x5a0f81);
    }
    class _0x2f0c9f extends _0x4f4953 {
      constructor(_0x1695fd) {
        var _0x48df7d;
        super();
        this.upstream = (_0x48df7d = _0x1695fd) !== null && _0x48df7d !== undefined ? _0x48df7d : undefined;
      }
      ["makeLogger"](_0x4b72b4) {
        var _0x1dd6ff;
        let _0x1bd586 = (_0x1dd6ff = this.upstream) === null || _0x1dd6ff === undefined ? undefined : _0x1dd6ff.makeLogger(_0x4b72b4);
        return (_0x27b223, ..._0x1b742b) => {
          var _0x29151f;
          let _0x48bb29 = (_0x29151f = _0x27b223.severity) !== null && _0x29151f !== undefined ? _0x29151f : _0x357af2.INFO;
          let _0x379e44 = Object.assign({
            'severity': _0x48bb29,
            'message': _0x5c8025.format(..._0x1b742b)
          }, _0x27b223);
          let _0x2afe61 = JSON.stringify(_0x379e44);
          if (_0x1bd586) {
            _0x1bd586(_0x27b223, _0x2afe61);
          } else {
            console.log('%s', _0x2afe61);
          }
        };
      }
      ["setFilters"]() {
        var _0x22ba21;
        if (!((_0x22ba21 = this.upstream) === null || _0x22ba21 === undefined)) {
          _0x22ba21.setFilters();
        }
      }
    }
    function _0x51e82f(_0x1bb5dc) {
      return new _0x2f0c9f(_0x1bb5dc);
    }
    _0x168bc9.env = {
      'nodeEnables': "GOOGLE_SDK_NODE_LOGGING"
    };
    var _0x421514 = new Map();
    var _0x382f38 = undefined;
    function _0x2fbfc1(_0x411044) {
      _0x382f38 = _0x411044;
      _0x421514.clear();
    }
    function _0x23eaca(_0x4c7528, _0x16fbb9) {
      if (!_0x382f38) {
        if (!_0x31c45f.env[_0x168bc9.env.nodeEnables]) {
          return _0x168bc9.placeholder;
        }
      }
      if (!_0x4c7528) {
        return _0x168bc9.placeholder;
      }
      if (_0x16fbb9) {
        _0x4c7528 = _0x16fbb9.instance.namespace + ':' + _0x4c7528;
      }
      let _0x22550c = _0x421514.get(_0x4c7528);
      if (_0x22550c) {
        return _0x22550c.func;
      }
      if (_0x382f38 === null) {
        return _0x168bc9.placeholder;
      } else {
        if (_0x382f38 === undefined) {
          _0x382f38 = _0x1128eb();
        }
      }
      let _0x302737 = (() => {
        let _0xa72d84 = undefined;
        return new _0x41725b(_0x4c7528, (_0xd191a5, ..._0x55e526) => {
          if (_0xa72d84 !== _0x382f38) {
            if (_0x382f38 === null) {
              return;
            } else {
              if (_0x382f38 === undefined) {
                _0x382f38 = _0x1128eb();
              }
            }
            _0xa72d84 = _0x382f38;
          }
          if (!(_0x382f38 === null || _0x382f38 === undefined)) {
            _0x382f38.log(_0x4c7528, _0xd191a5, ..._0x55e526);
          }
        });
      })();
      _0x421514.set(_0x4c7528, _0x302737);
      return _0x302737.func;
    }
  });
  var tN = y(_0x11ed09 => {
    var _0xf0202a = _0x11ed09 && _0x11ed09.__createBinding || (Object.create ? function (_0x3ab6b2, _0x271bd9, _0x4ac5e7, _0x40eb37) {
      if (_0x40eb37 === undefined) {
        _0x40eb37 = _0x4ac5e7;
      }
      var _0x420518 = Object.getOwnPropertyDescriptor(_0x271bd9, _0x4ac5e7);
      if (!_0x420518 || ("get" in _0x420518 ? !_0x271bd9.__esModule : _0x420518.writable || _0x420518.configurable)) {
        _0x420518 = {
          'enumerable': true,
          'get': function () {
            return _0x271bd9[_0x4ac5e7];
          }
        };
      }
      Object.defineProperty(_0x3ab6b2, _0x40eb37, _0x420518);
    } : function (_0x523f0c, _0x2b6fc9, _0x1fda45, _0x2324d1) {
      if (_0x2324d1 === undefined) {
        _0x2324d1 = _0x1fda45;
      }
      _0x523f0c[_0x2324d1] = _0x2b6fc9[_0x1fda45];
    });
    var _0x107683 = _0x11ed09 && _0x11ed09.__exportStar || function (_0x16adc2, _0x26a1c0) {
      for (var _0xb0cb0d in _0x16adc2) if (_0xb0cb0d !== "default" && !Object.prototype.hasOwnProperty.call(_0x26a1c0, _0xb0cb0d)) {
        _0xf0202a(_0x26a1c0, _0x16adc2, _0xb0cb0d);
      }
    };
    Object.defineProperty(_0x11ed09, "__esModule", {
      'value': true
    });
    _0x107683(Gt(), _0x11ed09);
  });
  var ID = y(_0x311670 => {
    var _0x5d5f61 = _0x311670 && _0x311670.__createBinding || (Object.create ? function (_0x4fc20c, _0x10325b, _0x3cbbfa, _0x56ef1c) {
      if (_0x56ef1c === undefined) {
        _0x56ef1c = _0x3cbbfa;
      }
      var _0x26550d = Object.getOwnPropertyDescriptor(_0x10325b, _0x3cbbfa);
      if (!_0x26550d || ("get" in _0x26550d ? !_0x10325b.__esModule : _0x26550d.writable || _0x26550d.configurable)) {
        _0x26550d = {
          'enumerable': true,
          'get': function () {
            return _0x10325b[_0x3cbbfa];
          }
        };
      }
      Object.defineProperty(_0x4fc20c, _0x56ef1c, _0x26550d);
    } : function (_0x5c9622, _0x296cd9, _0x4cdbaf, _0x128e2d) {
      if (_0x128e2d === undefined) {
        _0x128e2d = _0x4cdbaf;
      }
      _0x5c9622[_0x128e2d] = _0x296cd9[_0x4cdbaf];
    });
    var _0x591a06 = _0x311670 && _0x311670.__setModuleDefault || (Object.create ? function (_0x18b20c, _0x16ed19) {
      Object.defineProperty(_0x18b20c, "default", {
        'enumerable': true,
        'value': _0x16ed19
      });
    } : function (_0x5c5503, _0x30fe0f) {
      _0x5c5503["default"] = _0x30fe0f;
    });
    var _0x529938 = _0x311670 && _0x311670.__importStar || function () {
      var _0x33ebf3 = function (_0x7172e9) {
        _0x33ebf3 = Object.getOwnPropertyNames || function (_0x179805) {
          var _0x528483 = [];
          for (var _0x494a0d in _0x179805) if (Object.prototype.hasOwnProperty.call(_0x179805, _0x494a0d)) {
            _0x528483[_0x528483.length] = _0x494a0d;
          }
          return _0x528483;
        };
        return _0x33ebf3(_0x7172e9);
      };
      return function (_0x4cf7eb) {
        if (_0x4cf7eb && _0x4cf7eb.__esModule) {
          return _0x4cf7eb;
        }
        var _0x54c6d7 = {};
        if (_0x4cf7eb != null) {
          var _0x550a16 = _0x33ebf3(_0x4cf7eb);
          for (var _0x34a0f9 = 0x0; _0x34a0f9 < _0x550a16.length; _0x34a0f9++) {
            if (_0x550a16[_0x34a0f9] !== 'default') {
              _0x5d5f61(_0x54c6d7, _0x4cf7eb, _0x550a16[_0x34a0f9]);
            }
          }
        }
        _0x591a06(_0x54c6d7, _0x4cf7eb);
        return _0x54c6d7;
      };
    }();
    var _0x1f27e0 = _0x311670 && _0x311670.__exportStar || function (_0x1374ec, _0x165f42) {
      for (var _0x3f5752 in _0x1374ec) if (_0x3f5752 !== "default" && !Object.prototype.hasOwnProperty.call(_0x165f42, _0x3f5752)) {
        _0x5d5f61(_0x165f42, _0x1374ec, _0x3f5752);
      }
    };
    Object.defineProperty(_0x311670, "__esModule", {
      'value': true
    });
    _0x311670.gcpResidencyCache = _0x311670.METADATA_SERVER_DETECTION = _0x311670.HEADERS = _0x311670.HEADER_VALUE = _0x311670.HEADER_NAME = _0x311670.SECONDARY_HOST_ADDRESS = _0x311670.HOST_ADDRESS = _0x311670.BASE_PATH = undefined;
    _0x311670.instance = _0x5f2336;
    _0x311670.project = _0x542281;
    _0x311670.universe = _0x44f4c2;
    _0x311670.bulk = _0x328b25;
    _0x311670.isAvailable = _0x5556c9;
    _0x311670.resetIsAvailableCache = _0x3f50cf;
    _0x311670.getGCPResidency = _0x587c64;
    _0x311670.setGCPResidency = _0x148fb8;
    _0x311670.requestTimeout = _0x4a4526;
    var _0x365525 = E3();
    var _0x169d5d = co();
    var _0xed3335 = BS();
    var _0x28c67c = _0x529938(tN());
    _0x311670.BASE_PATH = "/computeMetadata/v1";
    _0x311670.HOST_ADDRESS = "http://169.254.169.254";
    _0x311670.SECONDARY_HOST_ADDRESS = "http://metadata.google.internal.";
    _0x311670.HEADER_NAME = "Metadata-Flavor";
    _0x311670.HEADER_VALUE = "Google";
    _0x311670.HEADERS = Object.freeze({
      [_0x311670.HEADER_NAME]: _0x311670.HEADER_VALUE
    });
    var _0x3af074 = _0x28c67c.log("gcp-metadata");
    _0x311670.METADATA_SERVER_DETECTION = Object.freeze({
      'assume-present': "don't try to ping the metadata server, but assume it's present",
      'none': "don't try to ping the metadata server, but don't try to use it either",
      'bios-only': "treat the result of a BIOS probe as canonical (don't fall back to pinging)",
      'ping-only': "skip the BIOS probe, and go straight to pinging"
    });
    function _0x35301b(_0xe646e6) {
      if (!_0xe646e6) {
        _0xe646e6 = process.env.GCE_METADATA_IP || process.env.GCE_METADATA_HOST || _0x311670.HOST_ADDRESS;
      }
      if (!/^https?:\/\//.test(_0xe646e6)) {
        _0xe646e6 = 'http://' + _0xe646e6;
      }
      return new URL(_0x311670.BASE_PATH, _0xe646e6).href;
    }
    function _0x96cda5(_0x1782b6) {
      Object.keys(_0x1782b6).forEach(_0x1f3138 => {
        switch (_0x1f3138) {
          case "params":
          case 'property':
          case "headers":
            break;
          case 'qs':
            throw Error("'qs' is not a valid configuration option. Please use 'params' instead.");
          default:
            throw Error("'" + _0x1f3138 + "' is not a valid configuration option.");
        }
      });
    }
    async function _0x2b9178(_0x1a7a65, _0x29116e = {}, _0x43884d = 0x3, _0x4e5dd1 = false) {
      let _0x4e12f7 = new Headers(_0x311670.HEADERS);
      let _0x24798b = '';
      let _0x2305e2 = {};
      if (typeof _0x1a7a65 === "object") {
        new Headers(_0x1a7a65.headers).forEach((_0x4a9535, _0x2e81c4) => _0x4e12f7.set(_0x2e81c4, _0x4a9535));
        _0x24798b = _0x1a7a65.metadataKey;
        _0x2305e2 = _0x1a7a65.params || _0x2305e2;
        _0x43884d = _0x1a7a65.noResponseRetries || _0x43884d;
        _0x4e5dd1 = _0x1a7a65.fastFail || _0x4e5dd1;
      } else {
        _0x24798b = _0x1a7a65;
      }
      if (typeof _0x29116e === 'string') {
        _0x24798b += '/' + _0x29116e;
      } else {
        _0x96cda5(_0x29116e);
        if (_0x29116e.property) {
          _0x24798b += '/' + _0x29116e.property;
        }
        new Headers(_0x29116e.headers).forEach((_0x3e21e2, _0x2a4d25) => _0x4e12f7.set(_0x2a4d25, _0x3e21e2));
        _0x2305e2 = _0x29116e.params || _0x2305e2;
      }
      let _0x6145f3 = _0x4e5dd1 ? _0x77571d : _0x365525.request;
      let _0x542295 = {
        'url': _0x35301b() + '/' + _0x24798b,
        'headers': _0x4e12f7,
        'retryConfig': {
          'noResponseRetries': _0x43884d
        },
        'params': _0x2305e2,
        'responseType': "text",
        'timeout': _0x4a4526()
      };
      _0x3af074.info("instance request %j", _0x542295);
      let _0x40cc54 = await _0x6145f3(_0x542295);
      _0x3af074.info("instance metadata is %s", _0x40cc54.data);
      let _0xf72f1 = _0x40cc54.headers.get(_0x311670.HEADER_NAME);
      if (_0xf72f1 !== _0x311670.HEADER_VALUE) {
        throw RangeError("Invalid response from metadata service: incorrect " + _0x311670.HEADER_NAME + " header. Expected '" + _0x311670.HEADER_VALUE + "', got " + (_0xf72f1 ? "'" + _0xf72f1 + "'" : "no header"));
      }
      if (typeof _0x40cc54.data === 'string') {
        try {
          return _0x169d5d.parse(_0x40cc54.data);
        } catch {}
      }
      return _0x40cc54.data;
    }
    async function _0x77571d(_0x18693f) {
      let _0x27aa31 = {
        ..._0x18693f,
        'url': _0x18693f.url?.["toString"]()["replace"](_0x35301b(), _0x35301b(_0x311670.SECONDARY_HOST_ADDRESS))
      };
      0x0;
      let _0x55070d = _0x365525.request(_0x18693f);
      0x0;
      let _0x51709e = _0x365525.request(_0x27aa31);
      return Promise.any([_0x55070d, _0x51709e]);
    }
    function _0x5f2336(_0x4b3ad8) {
      return _0x2b9178("instance", _0x4b3ad8);
    }
    function _0x542281(_0x3f65f5) {
      return _0x2b9178("project", _0x3f65f5);
    }
    function _0x44f4c2(_0x325e98) {
      return _0x2b9178("universe", _0x325e98);
    }
    async function _0x328b25(_0x42b34a) {
      let _0x3f4eba = {};
      await Promise.all(_0x42b34a.map(_0x5150a5 => {
        return (async () => {
          let _0x56e35f = await _0x2b9178(_0x5150a5);
          let _0x54e776 = _0x5150a5.metadataKey;
          _0x3f4eba[_0x54e776] = _0x56e35f;
        })();
      }));
      return _0x3f4eba;
    }
    function _0x3f10e3() {
      return process.env.DETECT_GCP_RETRIES ? Number(process.env.DETECT_GCP_RETRIES) : 0x0;
    }
    var _0x4c4b49;
    async function _0x5556c9() {
      if (process.env.METADATA_SERVER_DETECTION) {
        let _0x5a99fd = process.env.METADATA_SERVER_DETECTION.trim().toLocaleLowerCase();
        if (!(_0x5a99fd in _0x311670.METADATA_SERVER_DETECTION)) {
          throw RangeError("Unknown `METADATA_SERVER_DETECTION` env variable. Got `" + _0x5a99fd + "`, but it should be `" + Object.keys(_0x311670.METADATA_SERVER_DETECTION).join("`, `") + "`, or unset");
        }
        switch (_0x5a99fd) {
          case "assume-present":
            return true;
          case "none":
            return false;
          case "bios-only":
            return _0x587c64();
          case 'ping-only':
        }
      }
      try {
        if (_0x4c4b49 === undefined) {
          _0x4c4b49 = _0x2b9178("instance", undefined, _0x3f10e3(), !(process.env.GCE_METADATA_IP || process.env.GCE_METADATA_HOST));
        }
        await _0x4c4b49;
        return true;
      } catch (_0xa5f679) {
        if (process.env.DEBUG_AUTH) {
          console.info(_0xa5f679);
        }
        if (_0xa5f679.type === 'request-timeout') {
          return false;
        }
        if (_0xa5f679.response && _0xa5f679.response.status === 0x194) {
          return false;
        } else {
          if (!(_0xa5f679.response && _0xa5f679.response.status === 0x194) && (!_0xa5f679.code || !["EHOSTDOWN", "EHOSTUNREACH", "ENETUNREACH", "ENOENT", 'ENOTFOUND', "ECONNREFUSED"].includes(_0xa5f679.code.toString()))) {
            let _0x4d5795 = "UNKNOWN";
            if (_0xa5f679.code) {
              _0x4d5795 = _0xa5f679.code.toString();
            }
            process.emitWarning("received unexpected error = " + _0xa5f679.message + " code = " + _0x4d5795, 'MetadataLookupWarning');
          }
          return false;
        }
      }
    }
    function _0x3f50cf() {
      _0x4c4b49 = undefined;
    }
    _0x311670.gcpResidencyCache = null;
    function _0x587c64() {
      if (_0x311670.gcpResidencyCache === null) {
        _0x148fb8();
      }
      return _0x311670.gcpResidencyCache;
    }
    function _0x148fb8(_0x304f7f = null) {
      _0x311670.gcpResidencyCache = _0x304f7f !== null ? _0x304f7f : (0x0, _0xed3335.detectGCPResidency)();
    }
    function _0x4a4526() {
      return _0x587c64() ? 0x0 : 0xbb8;
    }
    _0x1f27e0(BS(), _0x311670);
  });
  var Et = y(_0x5c00d5 => {
    _0x5c00d5.byteLength = _0x15d675;
    _0x5c00d5.toByteArray = _0x178910;
    _0x5c00d5.fromByteArray = _0x45a35e;
    var _0xfeb85b = [];
    var _0x583e76 = [];
    var _0x2ac01d = typeof Uint8Array < 'u' ? Uint8Array : Array;
    _0x229bf1 = 0x0;
    for (_0x4d794c = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".length; _0x229bf1 < _0x4d794c; ++_0x229bf1) {
      _0xfeb85b[_0x229bf1] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/"[_0x229bf1];
      _0x583e76["ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/".charCodeAt(_0x229bf1)] = _0x229bf1;
    }
    var _0x229bf1;
    var _0x4d794c;
    _0x583e76[0x2d] = 0x3e;
    _0x583e76[0x5f] = 0x3f;
    function _0x3d5152(_0x27e6f6) {
      var _0x1e84f6 = _0x27e6f6.length;
      if (_0x1e84f6 % 0x4 > 0x0) {
        throw Error("Invalid string. Length must be a multiple of 4");
      }
      var _0xa6ce8d = _0x27e6f6.indexOf('=');
      if (_0xa6ce8d === -0x1) {
        _0xa6ce8d = _0x1e84f6;
      }
      var _0x5cade4 = _0xa6ce8d === _0x1e84f6 ? 0x0 : 0x4 - _0xa6ce8d % 0x4;
      return [_0xa6ce8d, _0x5cade4];
    }
    function _0x15d675(_0x3899d6) {
      var _0x4fc656 = _0x3d5152(_0x3899d6);
      var _0x32e0ff = _0x4fc656[0x0];
      var _0x24a699 = _0x4fc656[0x1];
      return (_0x32e0ff + _0x24a699) * 0x3 / 0x4 - _0x24a699;
    }
    function _0x519a5e(_0x5454a9, _0x4c413d, _0x15cf4e) {
      return (_0x4c413d + _0x15cf4e) * 0x3 / 0x4 - _0x15cf4e;
    }
    function _0x178910(_0x56d87d) {
      var _0x18e86a;
      var _0xacb81c = _0x3d5152(_0x56d87d);
      var _0x4f89a9 = _0xacb81c[0x0];
      var _0x1031f3 = _0xacb81c[0x1];
      var _0x1609b7 = new _0x2ac01d(_0x519a5e(_0x56d87d, _0x4f89a9, _0x1031f3));
      var _0x4758da = 0x0;
      var _0x263f53 = _0x1031f3 > 0x0 ? _0x4f89a9 - 0x4 : _0x4f89a9;
      var _0x469f93;
      for (_0x469f93 = 0x0; _0x469f93 < _0x263f53; _0x469f93 += 0x4) {
        _0x18e86a = _0x583e76[_0x56d87d.charCodeAt(_0x469f93)] << 0x12 | _0x583e76[_0x56d87d.charCodeAt(_0x469f93 + 0x1)] << 0xc | _0x583e76[_0x56d87d.charCodeAt(_0x469f93 + 0x2)] << 0x6 | _0x583e76[_0x56d87d.charCodeAt(_0x469f93 + 0x3)];
        _0x1609b7[_0x4758da++] = _0x18e86a >> 0x10 & 0xff;
        _0x1609b7[_0x4758da++] = _0x18e86a >> 0x8 & 0xff;
        _0x1609b7[_0x4758da++] = _0x18e86a & 0xff;
      }
      if (_0x1031f3 === 0x2) {
        _0x18e86a = _0x583e76[_0x56d87d.charCodeAt(_0x469f93)] << 0x2 | _0x583e76[_0x56d87d.charCodeAt(_0x469f93 + 0x1)] >> 0x4;
        _0x1609b7[_0x4758da++] = _0x18e86a & 0xff;
      }
      if (_0x1031f3 === 0x1) {
        _0x18e86a = _0x583e76[_0x56d87d.charCodeAt(_0x469f93)] << 0xa | _0x583e76[_0x56d87d.charCodeAt(_0x469f93 + 0x1)] << 0x4 | _0x583e76[_0x56d87d.charCodeAt(_0x469f93 + 0x2)] >> 0x2;
        _0x1609b7[_0x4758da++] = _0x18e86a >> 0x8 & 0xff;
        _0x1609b7[_0x4758da++] = _0x18e86a & 0xff;
      }
      return _0x1609b7;
    }
    function _0x34185c(_0x2a5e69) {
      return _0xfeb85b[_0x2a5e69 >> 0x12 & 0x3f] + _0xfeb85b[_0x2a5e69 >> 0xc & 0x3f] + _0xfeb85b[_0x2a5e69 >> 0x6 & 0x3f] + _0xfeb85b[_0x2a5e69 & 0x3f];
    }
    function _0x23c328(_0x4c19bf, _0x50d1fd, _0x49cdbe) {
      var _0x4b0243;
      var _0x2d938b = [];
      for (var _0x58c235 = _0x50d1fd; _0x58c235 < _0x49cdbe; _0x58c235 += 0x3) {
        _0x4b0243 = (_0x4c19bf[_0x58c235] << 0x10 & 0xff0000) + (_0x4c19bf[_0x58c235 + 0x1] << 0x8 & 0xff00) + (_0x4c19bf[_0x58c235 + 0x2] & 0xff);
        _0x2d938b.push(_0x34185c(_0x4b0243));
      }
      return _0x2d938b.join('');
    }
    function _0x45a35e(_0x49d8e2) {
      var _0x4a77a5;
      var _0x8e5091 = _0x49d8e2.length;
      var _0x540e3e = _0x8e5091 % 0x3;
      var _0x317972 = [];
      var _0x13ba42 = 0x0;
      for (var _0x222d1a = _0x8e5091 - _0x540e3e; _0x13ba42 < _0x222d1a; _0x13ba42 += 0x3fff) {
        _0x317972.push(_0x23c328(_0x49d8e2, _0x13ba42, _0x13ba42 + 0x3fff > _0x222d1a ? _0x222d1a : _0x13ba42 + 0x3fff));
      }
      if (_0x540e3e === 0x1) {
        _0x4a77a5 = _0x49d8e2[_0x8e5091 - 0x1];
        _0x317972.push(_0xfeb85b[_0x4a77a5 >> 0x2] + _0xfeb85b[_0x4a77a5 << 0x4 & 0x3f] + '==');
      } else {
        if (_0x540e3e === 0x2) {
          _0x4a77a5 = (_0x49d8e2[_0x8e5091 - 0x2] << 0x8) + _0x49d8e2[_0x8e5091 - 0x1];
          _0x317972.push(_0xfeb85b[_0x4a77a5 >> 0xa] + _0xfeb85b[_0x4a77a5 >> 0x4 & 0x3f] + _0xfeb85b[_0x4a77a5 << 0x2 & 0x3f] + '=');
        }
      }
      return _0x317972.join('');
    }
  });
  var wS = y(_0x6c0292 => {
    Object.defineProperty(_0x6c0292, '__esModule', {
      'value': true
    });
    _0x6c0292.fromArrayBufferToHex = _0x4f5147;
    function _0x4f5147(_0xb3a923) {
      return Array.from(new Uint8Array(_0xb3a923)).map(_0xde2a09 => {
        return _0xde2a09.toString(0x10).padStart(0x2, '0');
      }).join('');
    }
  });
  var zt = y(_0x50a193 => {
    Object.defineProperty(_0x50a193, "__esModule", {
      'value': true
    });
    _0x50a193.BrowserCrypto = undefined;
    var _0x48a530 = Et();
    var _0x5bf204 = wS();
    class _0x589fce {
      constructor() {
        if (typeof window > 'u' || window.crypto === undefined || window.crypto.subtle === undefined) {
          throw Error("SubtleCrypto not found. Make sure it's an https:// website.");
        }
      }
      async ["sha256DigestBase64"](_0x35947c) {
        let _0x3c3ad7 = new TextEncoder().encode(_0x35947c);
        let _0x49bd0b = await window.crypto.subtle.digest("SHA-256", _0x3c3ad7);
        return _0x48a530.fromByteArray(new Uint8Array(_0x49bd0b));
      }
      ["randomBytesBase64"](_0x2f5f2e) {
        let _0x4392f8 = new Uint8Array(_0x2f5f2e);
        window.crypto.getRandomValues(_0x4392f8);
        return _0x48a530.fromByteArray(_0x4392f8);
      }
      static ["padBase64"](_0x17a4ba) {
        while (_0x17a4ba.length % 0x4 !== 0x0) {
          _0x17a4ba += '=';
        }
        return _0x17a4ba;
      }
      async ["verify"](_0x2b2f8b, _0x101a34, _0x285d25) {
        let _0x3c8d35 = {
          'name': "RSASSA-PKCS1-v1_5",
          'hash': {
            'name': 'SHA-256'
          }
        };
        let _0x12dece = new TextEncoder().encode(_0x101a34);
        let _0xb27f3b = _0x48a530.toByteArray(_0x589fce.padBase64(_0x285d25));
        let _0xeb7ad2 = await window.crypto.subtle.importKey("jwk", _0x2b2f8b, _0x3c8d35, true, ["verify"]);
        return await window.crypto.subtle.verify(_0x3c8d35, _0xeb7ad2, _0xb27f3b, _0x12dece);
      }
      async ["sign"](_0x14d69d, _0x552810) {
        let _0x5614b9 = {
          'name': "RSASSA-PKCS1-v1_5",
          'hash': {
            'name': 'SHA-256'
          }
        };
        let _0x55a0cf = new TextEncoder().encode(_0x552810);
        let _0x91fa05 = await window.crypto.subtle.importKey('jwk', _0x14d69d, _0x5614b9, true, ["sign"]);
        let _0x58f8a7 = await window.crypto.subtle.sign(_0x5614b9, _0x91fa05, _0x55a0cf);
        return _0x48a530.fromByteArray(new Uint8Array(_0x58f8a7));
      }
      ["decodeBase64StringUtf8"](_0x216b0a) {
        let _0x10be6b = _0x48a530.toByteArray(_0x589fce.padBase64(_0x216b0a));
        return new TextDecoder().decode(_0x10be6b);
      }
      ["encodeBase64StringUtf8"](_0x29a5e7) {
        let _0x389a18 = new TextEncoder().encode(_0x29a5e7);
        return _0x48a530.fromByteArray(_0x389a18);
      }
      async ["sha256DigestHex"](_0x256755) {
        let _0x444ee7 = new TextEncoder().encode(_0x256755);
        let _0x2c42af = await window.crypto.subtle.digest("SHA-256", _0x444ee7);
        0x0;
        return _0x5bf204.fromArrayBufferToHex(_0x2c42af);
      }
      async ["signWithHmacSha256"](_0xb14e09, _0x354364) {
        let _0x3bb3f5 = typeof _0xb14e09 === 'string' ? _0xb14e09 : String.fromCharCode(...new Uint16Array(_0xb14e09));
        let _0x6bae08 = new TextEncoder();
        let _0x3ce460 = await window.crypto.subtle.importKey("raw", _0x6bae08.encode(_0x3bb3f5), {
          'name': "HMAC",
          'hash': {
            'name': "SHA-256"
          }
        }, false, ["sign"]);
        return window.crypto.subtle.sign("HMAC", _0x3ce460, _0x6bae08.encode(_0x354364));
      }
    }
    _0x50a193.BrowserCrypto = _0x589fce;
  });
  var Bt = y(_0xa5d464 => {
    Object.defineProperty(_0xa5d464, "__esModule", {
      'value': true
    });
    _0xa5d464.NodeCrypto = undefined;
    var _0x3b1ede = e("crypto");
    class _0x15af33 {
      async ['sha256DigestBase64'](_0x5de382) {
        return _0x3b1ede.createHash('sha256').update(_0x5de382).digest("base64");
      }
      ["randomBytesBase64"](_0xcb78ec) {
        return _0x3b1ede.randomBytes(_0xcb78ec).toString("base64");
      }
      async ["verify"](_0x3b2a01, _0x1cb37a, _0x5de864) {
        let _0x1b01b4 = _0x3b1ede.createVerify("RSA-SHA256");
        _0x1b01b4.update(_0x1cb37a);
        _0x1b01b4.end();
        return _0x1b01b4.verify(_0x3b2a01, _0x5de864, 'base64');
      }
      async ["sign"](_0x2bbd93, _0x4f1b75) {
        let _0x1e9a1c = _0x3b1ede.createSign('RSA-SHA256');
        _0x1e9a1c.update(_0x4f1b75);
        _0x1e9a1c.end();
        return _0x1e9a1c.sign(_0x2bbd93, "base64");
      }
      ["decodeBase64StringUtf8"](_0x943395) {
        return Buffer.from(_0x943395, 'base64').toString("utf-8");
      }
      ['encodeBase64StringUtf8'](_0x53ed52) {
        return Buffer.from(_0x53ed52, 'utf-8').toString("base64");
      }
      async ["sha256DigestHex"](_0x4aca0b) {
        return _0x3b1ede.createHash("sha256").update(_0x4aca0b).digest("hex");
      }
      async ['signWithHmacSha256'](_0x25cefe, _0x52d14b) {
        let _0x3f793a = typeof _0x25cefe === "string" ? _0x25cefe : _0x5eb94d(_0x25cefe);
        return _0x2f5e8b(_0x3b1ede.createHmac("sha256", _0x3f793a).update(_0x52d14b).digest());
      }
    }
    _0xa5d464.NodeCrypto = _0x15af33;
    function _0x2f5e8b(_0x480a80) {
      return _0x480a80.buffer.slice(_0x480a80.byteOffset, _0x480a80.byteOffset + _0x480a80.byteLength);
    }
    function _0x5eb94d(_0x5f5832) {
      return Buffer.from(_0x5f5832);
    }
  });
  var LD = y(_0x9e5281 => {
    var _0x548b3d = _0x9e5281 && _0x9e5281.__createBinding || (Object.create ? function (_0x4fd9ad, _0x6d08ba, _0x2a7729, _0x26f14e) {
      if (_0x26f14e === undefined) {
        _0x26f14e = _0x2a7729;
      }
      var _0x5a500b = Object.getOwnPropertyDescriptor(_0x6d08ba, _0x2a7729);
      if (!_0x5a500b || ("get" in _0x5a500b ? !_0x6d08ba.__esModule : _0x5a500b.writable || _0x5a500b.configurable)) {
        _0x5a500b = {
          'enumerable': true,
          'get': function () {
            return _0x6d08ba[_0x2a7729];
          }
        };
      }
      Object.defineProperty(_0x4fd9ad, _0x26f14e, _0x5a500b);
    } : function (_0x31c4a1, _0x195808, _0x5bf1a2, _0x5993ed) {
      if (_0x5993ed === undefined) {
        _0x5993ed = _0x5bf1a2;
      }
      _0x31c4a1[_0x5993ed] = _0x195808[_0x5bf1a2];
    });
    var _0x5603ae = _0x9e5281 && _0x9e5281.__exportStar || function (_0xe028ad, _0x2b7af8) {
      for (var _0x40df54 in _0xe028ad) if (_0x40df54 !== "default" && !Object.prototype.hasOwnProperty.call(_0x2b7af8, _0x40df54)) {
        _0x548b3d(_0x2b7af8, _0xe028ad, _0x40df54);
      }
    };
    Object.defineProperty(_0x9e5281, "__esModule", {
      'value': true
    });
    _0x9e5281.createCrypto = _0x12b818;
    _0x9e5281.hasBrowserCrypto = _0xbd2ba9;
    var _0x58c348 = zt();
    var _0x334544 = Bt();
    _0x5603ae(wS(), _0x9e5281);
    function _0x12b818() {
      if (_0xbd2ba9()) {
        return new _0x58c348.BrowserCrypto();
      }
      return new _0x334544.NodeCrypto();
    }
    function _0xbd2ba9() {
      return typeof window < 'u' && typeof window.crypto < 'u' && typeof window.crypto.subtle < 'u';
    }
  });
  var Sf = y((_0x5355f0, _0x34851f) => {
    var _0x5c034c = e("buffer");
    var _0x3c7eac = _0x5c034c.Buffer;
    function _0x36e448(_0x2d7196, _0x1dff97) {
      for (var _0x1bbbd9 in _0x2d7196) _0x1dff97[_0x1bbbd9] = _0x2d7196[_0x1bbbd9];
    }
    if (_0x3c7eac.from && _0x3c7eac.alloc && _0x3c7eac.allocUnsafe && _0x3c7eac.allocUnsafeSlow) {
      _0x34851f.exports = _0x5c034c;
    } else {
      _0x36e448(_0x5c034c, _0x5355f0);
      _0x5355f0.Buffer = _0x510a2a;
    }
    function _0x510a2a(_0x3d507f, _0x2fa865, _0x366a2f) {
      return _0x3c7eac(_0x3d507f, _0x2fa865, _0x366a2f);
    }
    _0x510a2a.prototype = Object.create(_0x3c7eac.prototype);
    _0x36e448(_0x3c7eac, _0x510a2a);
    _0x510a2a.from = function (_0xfb8a05, _0x212a3e, _0x92ea38) {
      if (typeof _0xfb8a05 === "number") {
        throw TypeError("Argument must not be a number");
      }
      return _0x3c7eac(_0xfb8a05, _0x212a3e, _0x92ea38);
    };
    _0x510a2a.alloc = function (_0x219992, _0x3a1292, _0x219710) {
      if (typeof _0x219992 !== "number") {
        throw TypeError("Argument must be a number");
      }
      var _0x4ccfa0 = _0x3c7eac(_0x219992);
      if (_0x3a1292 !== undefined) {
        if (typeof _0x219710 === "string") {
          _0x4ccfa0.fill(_0x3a1292, _0x219710);
        } else {
          _0x4ccfa0.fill(_0x3a1292);
        }
      } else {
        _0x4ccfa0.fill(0x0);
      }
      return _0x4ccfa0;
    };
    _0x510a2a.allocUnsafe = function (_0x4d68fa) {
      if (typeof _0x4d68fa !== "number") {
        throw TypeError("Argument must be a number");
      }
      return _0x3c7eac(_0x4d68fa);
    };
    _0x510a2a.allocUnsafeSlow = function (_0x1cc8fd) {
      if (typeof _0x1cc8fd !== "number") {
        throw TypeError("Argument must be a number");
      }
      return _0x5c034c.SlowBuffer(_0x1cc8fd);
    };
  });
  var St = y((_0x519a80, _0x5e31f9) => {
    function _0x52969e(_0x2cca8c) {
      var _0x534a19 = (_0x2cca8c / 0x8 | 0x0) + (_0x2cca8c % 0x8 === 0x0 ? 0x0 : 0x1);
      return _0x534a19;
    }
    var _0x3960f9 = {
      'ES256': _0x52969e(0x100),
      'ES384': _0x52969e(0x180),
      'ES512': _0x52969e(0x209)
    };
    function _0x232640(_0x5691e6) {
      var _0x2b6110 = _0x3960f9[_0x5691e6];
      if (_0x2b6110) {
        return _0x2b6110;
      }
      throw Error("Unknown algorithm \"" + _0x5691e6 + "\"");
    }
    _0x5e31f9.exports = _0x232640;
  });
  var Yh = y((_0x1e05c6, _0x472de1) => {
    var _0x3b0418 = Sf().Buffer;
    var _0x34dfa2 = St();
    function _0x235295(_0x3d9242) {
      return _0x3d9242.replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
    }
    function _0x5a1248(_0x4a270f) {
      if (_0x3b0418.isBuffer(_0x4a270f)) {
        return _0x4a270f;
      } else {
        if (typeof _0x4a270f === "string") {
          return _0x3b0418.from(_0x4a270f, 'base64');
        }
      }
      throw TypeError("ECDSA signature must be a Base64 string or a Buffer");
    }
    function _0x1d0e1f(_0x10733e, _0x240d63) {
      _0x10733e = _0x5a1248(_0x10733e);
      var _0x662679 = _0x34dfa2(_0x240d63);
      var _0x199a47 = _0x662679 + 0x1;
      var _0x1ce3b5 = _0x10733e.length;
      var _0x3f64aa = 0x0;
      if (_0x10733e[_0x3f64aa++] !== 48) {
        throw Error("Could not find expected \"seq\"");
      }
      var _0x3414b2 = _0x10733e[_0x3f64aa++];
      if (_0x3414b2 === 129) {
        _0x3414b2 = _0x10733e[_0x3f64aa++];
      }
      if (_0x1ce3b5 - _0x3f64aa < _0x3414b2) {
        throw Error("\"seq\" specified length of \"" + _0x3414b2 + "\", only \"" + (_0x1ce3b5 - _0x3f64aa) + "\" remaining");
      }
      if (_0x10733e[_0x3f64aa++] !== 2) {
        throw Error("Could not find expected \"int\" for \"r\"");
      }
      var _0x1eb25e = _0x10733e[_0x3f64aa++];
      if (_0x1ce3b5 - _0x3f64aa - 0x2 < _0x1eb25e) {
        throw Error("\"r\" specified length of \"" + _0x1eb25e + "\", only \"" + (_0x1ce3b5 - _0x3f64aa - 0x2) + "\" available");
      }
      if (_0x199a47 < _0x1eb25e) {
        throw Error("\"r\" specified length of \"" + _0x1eb25e + "\", max of \"" + _0x199a47 + "\" is acceptable");
      }
      var _0x169e63 = _0x3f64aa;
      _0x3f64aa += _0x1eb25e;
      if (_0x10733e[_0x3f64aa++] !== 2) {
        throw Error("Could not find expected \"int\" for \"s\"");
      }
      var _0x15dd96 = _0x10733e[_0x3f64aa++];
      if (_0x1ce3b5 - _0x3f64aa !== _0x15dd96) {
        throw Error("\"s\" specified length of \"" + _0x15dd96 + "\", expected \"" + (_0x1ce3b5 - _0x3f64aa) + "\"");
      }
      if (_0x199a47 < _0x15dd96) {
        throw Error("\"s\" specified length of \"" + _0x15dd96 + "\", max of \"" + _0x199a47 + "\" is acceptable");
      }
      var _0x440542 = _0x3f64aa;
      _0x3f64aa += _0x15dd96;
      if (_0x3f64aa !== _0x1ce3b5) {
        throw Error("Expected to consume entire buffer, but \"" + (_0x1ce3b5 - _0x3f64aa) + "\" bytes remain");
      }
      var _0xc1667 = _0x662679 - _0x1eb25e;
      var _0x5b2d89 = _0x662679 - _0x15dd96;
      var _0x1d4033 = _0x3b0418.allocUnsafe(_0xc1667 + _0x1eb25e + _0x5b2d89 + _0x15dd96);
      for (_0x3f64aa = 0x0; _0x3f64aa < _0xc1667; ++_0x3f64aa) {
        _0x1d4033[_0x3f64aa] = 0x0;
      }
      _0x10733e.copy(_0x1d4033, _0x3f64aa, _0x169e63 + Math.max(-_0xc1667, 0x0), _0x169e63 + _0x1eb25e);
      _0x3f64aa = _0x662679;
      for (var _0x59c376 = _0x3f64aa; _0x3f64aa < _0x59c376 + _0x5b2d89; ++_0x3f64aa) {
        _0x1d4033[_0x3f64aa] = 0x0;
      }
      _0x10733e.copy(_0x1d4033, _0x3f64aa, _0x440542 + Math.max(-_0x5b2d89, 0x0), _0x440542 + _0x15dd96);
      _0x1d4033 = _0x1d4033.toString("base64");
      _0x1d4033 = _0x235295(_0x1d4033);
      return _0x1d4033;
    }
    function _0x3d398(_0x1c8163, _0x5f219e, _0x2e2867) {
      var _0x3f1c83 = 0x0;
      while (_0x5f219e + _0x3f1c83 < _0x2e2867 && _0x1c8163[_0x5f219e + _0x3f1c83] === 0x0) {
        ++_0x3f1c83;
      }
      var _0x5e4c71 = _0x1c8163[_0x5f219e + _0x3f1c83] >= 0x80;
      if (_0x5e4c71) {
        --_0x3f1c83;
      }
      return _0x3f1c83;
    }
    function _0x3e051d(_0x2202ac, _0x4c89c0) {
      _0x2202ac = _0x5a1248(_0x2202ac);
      var _0xd2482 = _0x34dfa2(_0x4c89c0);
      var _0x1f00b5 = _0x2202ac.length;
      if (_0x1f00b5 !== _0xd2482 * 0x2) {
        throw TypeError("\"" + _0x4c89c0 + "\" signatures must be \"" + _0xd2482 * 0x2 + "\" bytes, saw \"" + _0x1f00b5 + "\"");
      }
      var _0xe8618d = _0x3d398(_0x2202ac, 0x0, _0xd2482);
      var _0x4fabd7 = _0x3d398(_0x2202ac, _0xd2482, _0x2202ac.length);
      var _0xdc0f = _0xd2482 - _0xe8618d;
      var _0x305148 = _0xd2482 - _0x4fabd7;
      var _0x3114d0 = 0x2 + _0xdc0f + 0x1 + 0x1 + _0x305148;
      var _0x265306 = _0x3114d0 < 0x80;
      var _0x2bddd1 = _0x3b0418.allocUnsafe((_0x265306 ? 0x2 : 0x3) + _0x3114d0);
      var _0x1efd47 = 0x0;
      _0x2bddd1[_0x1efd47++] = 48;
      if (_0x265306) {
        _0x2bddd1[_0x1efd47++] = _0x3114d0;
      } else {
        _0x2bddd1[_0x1efd47++] = 129;
        _0x2bddd1[_0x1efd47++] = _0x3114d0 & 0xff;
      }
      _0x2bddd1[_0x1efd47++] = 2;
      _0x2bddd1[_0x1efd47++] = _0xdc0f;
      if (_0xe8618d < 0x0) {
        _0x2bddd1[_0x1efd47++] = 0x0;
        _0x1efd47 += _0x2202ac.copy(_0x2bddd1, _0x1efd47, 0x0, _0xd2482);
      } else {
        _0x1efd47 += _0x2202ac.copy(_0x2bddd1, _0x1efd47, _0xe8618d, _0xd2482);
      }
      _0x2bddd1[_0x1efd47++] = 2;
      _0x2bddd1[_0x1efd47++] = _0x305148;
      if (_0x4fabd7 < 0x0) {
        _0x2bddd1[_0x1efd47++] = 0x0;
        _0x2202ac.copy(_0x2bddd1, _0x1efd47, _0xd2482);
      } else {
        _0x2202ac.copy(_0x2bddd1, _0x1efd47, _0xd2482 + _0x4fabd7);
      }
      return _0x2bddd1;
    }
    _0x472de1.exports = {
      'derToJose': _0x1d0e1f,
      'joseToDer': _0x3e051d
    };
  });
  var Uf = y(_0x456fc5 => {
    Object.defineProperty(_0x456fc5, "__esModule", {
      'value': true
    });
    _0x456fc5.LRUCache = undefined;
    _0x456fc5.snakeToCamel = _0x542a7c;
    _0x456fc5.originalOrCamelOptions = _0x4cf8cb;
    _0x456fc5.removeUndefinedValuesInObject = _0x58d4a5;
    _0x456fc5.isValidFile = _0x4a352f;
    _0x456fc5.getWellKnownCertificateConfigFileLocation = _0x75447c;
    var _0x15b9a8 = e('fs');
    var _0x20717c = e('os');
    var _0x5dfa21 = e('path');
    function _0x542a7c(_0x5555c6) {
      return _0x5555c6.replace(/([_][^_])/g, _0x4eb27a => _0x4eb27a.slice(0x1).toUpperCase());
    }
    function _0x4cf8cb(_0x5c90c7) {
      function _0x270a80(_0x1fd7bd) {
        let _0x225af2 = _0x5c90c7 || {};
        return _0x225af2[_0x1fd7bd] ?? _0x225af2[_0x542a7c(_0x1fd7bd)];
      }
      return {
        'get': _0x270a80
      };
    }
    class _0xc499d6 {
      ["capacity"];
      #O = new Map();
      ['maxAge'];
      constructor(_0x23c0b9) {
        this.capacity = _0x23c0b9.capacity;
        this.maxAge = _0x23c0b9.maxAge;
      }
      #f(_0x31a45e, _0x34fd8f) {
        this.#O["delete"](_0x31a45e);
        this.#O.set(_0x31a45e, {
          'value': _0x34fd8f,
          'lastAccessed': Date.now()
        });
      }
      ["set"](_0x5a2b10, _0x3655f5) {
        this.#f(_0x5a2b10, _0x3655f5);
        this.#J();
      }
      ['get'](_0x2be836) {
        let _0x16b16c = this.#O.get(_0x2be836);
        if (!_0x16b16c) {
          return;
        }
        this.#f(_0x2be836, _0x16b16c.value);
        this.#J();
        return _0x16b16c.value;
      }
      #J() {
        let _0x5ed204 = this.maxAge ? Date.now() - this.maxAge : 0x0;
        let _0x13dfdd = this.#O.entries().next();
        while (!_0x13dfdd.done && (this.#O.size > this.capacity || _0x13dfdd.value[0x1].lastAccessed < _0x5ed204)) {
          this.#O["delete"](_0x13dfdd.value[0x0]);
          _0x13dfdd = this.#O.entries().next();
        }
      }
    }
    _0x456fc5.LRUCache = _0xc499d6;
    function _0x58d4a5(_0x366fe5) {
      Object.entries(_0x366fe5).forEach(([_0x7d2a92, _0x260a48]) => {
        if (_0x260a48 === undefined || _0x260a48 === "undefined") {
          delete _0x366fe5[_0x7d2a92];
        }
      });
      return _0x366fe5;
    }
    async function _0x4a352f(_0x19ec7f) {
      try {
        return (await _0x15b9a8.promises.lstat(_0x19ec7f)).isFile();
      } catch (_0x400515) {
        return false;
      }
    }
    function _0x75447c() {
      let _0x4db918 = process.env.CLOUDSDK_CONFIG || (_0x4a76c5() ? _0x5dfa21.join(process.env.APPDATA || '', "gcloud") : _0x5dfa21.join(process.env.HOME || '', ".config", "gcloud"));
      return _0x5dfa21.join(_0x4db918, "certificate_config.json");
    }
    function _0x4a76c5() {
      return _0x20717c.platform().startsWith("win");
    }
  });
  var kt = y((_0x535800, _0x1040f1) => {
    _0x1040f1.exports = {
      'name': "google-auth-library",
      'version': "10.5.0",
      'author': "Google Inc.",
      'description': "Google APIs Authentication Client Library for Node.js",
      'engines': {
        'node': ">=18"
      },
      'main': './build/src/index.js',
      'types': "./build/src/index.d.ts",
      'repository': 'googleapis/google-auth-library-nodejs.git',
      'keywords': ['google', 'api', "google apis", "client", "client library"],
      'dependencies': {
        'base64-js': "^1.3.0",
        'ecdsa-sig-formatter': "^1.0.11",
        'gaxios': "^7.0.0",
        'gcp-metadata': '^8.0.0',
        'google-logging-utils': '^1.0.0',
        'gtoken': '^8.0.0',
        'jws': "^4.0.0"
      },
      'devDependencies': {
        '@types/base64-js': "^1.2.5",
        '@types/jws': "^3.1.0",
        '@types/mocha': "^10.0.10",
        '@types/mv': '^2.1.0',
        '@types/ncp': "^2.0.1",
        '@types/node': "^22.0.0",
        '@types/sinon': '^17.0.0',
        'assert-rejects': "^1.0.0",
        'c8': "^10.0.0",
        'codecov': '^3.0.2',
        'gts': '^6.0.0',
        'is-docker': "^3.0.0",
        'jsdoc': '^4.0.0',
        'jsdoc-fresh': '^5.0.0',
        'jsdoc-region-tag': "^4.0.0",
        'karma': "^6.0.0",
        'karma-chrome-launcher': "^3.0.0",
        'karma-coverage': '^2.0.0',
        'karma-firefox-launcher': "^2.0.0",
        'karma-mocha': "^2.0.0",
        'karma-sourcemap-loader': "^0.4.0",
        'karma-webpack': '^5.0.1',
        'keypair': "^1.0.4",
        'mocha': "^11.1.0",
        'mv': "^2.1.1",
        'ncp': "^2.0.0",
        'nock': "^14.0.5",
        'null-loader': '^4.0.0',
        'puppeteer': "^24.0.0",
        'sinon': "^21.0.0",
        'ts-loader': '^8.0.0',
        'typescript': "5.8.2",
        'webpack': "^5.21.2",
        'webpack-cli': "^4.0.0"
      },
      'files': ['build/src', "!build/src/**/*.map"],
      'scripts': {
        'test': "c8 mocha build/test",
        'clean': "gts clean",
        'prepare': "npm run compile",
        'lint': "gts check --no-inline-config",
        'compile': "tsc -p .",
        'fix': "gts fix",
        'pretest': "npm run compile -- --sourceMap",
        'docs': "jsdoc -c .jsdoc.js",
        'samples-setup': "cd samples/ && npm link ../ && npm run setup && cd ../",
        'samples-test': "cd samples/ && npm link ../ && npm test && cd ../",
        'system-test': "mocha build/system-test --timeout 60000",
        'presystem-test': "npm run compile -- --sourceMap",
        'webpack': "webpack",
        'browser-test': "karma start",
        'docs-test': "echo 'disabled until linkinator is fixed'",
        'predocs-test': "npm run docs",
        'prelint': "cd samples; npm link ../; npm install"
      },
      'license': "Apache-2.0"
    };
  });
  var CS = y(_0x3b4801 => {
    Object.defineProperty(_0x3b4801, '__esModule', {
      'value': true
    });
    _0x3b4801.USER_AGENT = _0x3b4801.PRODUCT_NAME = _0x3b4801.pkg = undefined;
    var _0x4bfc57 = kt();
    _0x3b4801.pkg = _0x4bfc57;
    _0x3b4801.PRODUCT_NAME = "google-api-nodejs-client";
    var _0x2387ae = "google-api-nodejs-client/" + _0x4bfc57.version;
    _0x3b4801.USER_AGENT = _0x2387ae;
  });
  var J6 = y(_0x555bd6 => {
    Object.defineProperty(_0x555bd6, '__esModule', {
      'value': true
    });
    _0x555bd6.AuthClient = _0x555bd6.DEFAULT_EAGER_REFRESH_THRESHOLD_MILLIS = _0x555bd6.DEFAULT_UNIVERSE = undefined;
    var _0x2052d3 = e("events");
    var _0x5c6b89 = E3();
    var _0x145e0c = Uf();
    var _0x120736 = tN();
    var _0x4516cb = CS();
    _0x555bd6.DEFAULT_UNIVERSE = 'googleapis.com';
    _0x555bd6.DEFAULT_EAGER_REFRESH_THRESHOLD_MILLIS = 0x493e0;
    0x0;
    class _0x211f0b extends _0x2052d3.EventEmitter {
      ['apiKey'];
      ["projectId"];
      ["quotaProjectId"];
      ["transporter"];
      ["credentials"] = {};
      ['eagerRefreshThresholdMillis'] = _0x555bd6.DEFAULT_EAGER_REFRESH_THRESHOLD_MILLIS;
      ["forceRefreshOnFailure"] = false;
      ["universeDomain"] = _0x555bd6.DEFAULT_UNIVERSE;
      static ["RequestMethodNameSymbol"] = Symbol("request method name");
      static ["RequestLogIdSymbol"] = Symbol("request log id");
      constructor(_0x353bf2 = {}) {
        super();
        0x0;
        let _0x8e0ce8 = _0x145e0c.originalOrCamelOptions(_0x353bf2);
        this.apiKey = _0x353bf2.apiKey;
        this.projectId = _0x8e0ce8.get("project_id") ?? null;
        this.quotaProjectId = _0x8e0ce8.get("quota_project_id");
        this.credentials = _0x8e0ce8.get("credentials") ?? {};
        this.universeDomain = _0x8e0ce8.get("universe_domain") ?? _0x555bd6.DEFAULT_UNIVERSE;
        this.transporter = _0x353bf2.transporter ?? new _0x5c6b89.Gaxios(_0x353bf2.transporterOptions);
        if (_0x8e0ce8.get('useAuthRequestParameters') !== false) {
          this.transporter.interceptors.request.add(_0x211f0b.DEFAULT_REQUEST_INTERCEPTOR);
          this.transporter.interceptors.response.add(_0x211f0b.DEFAULT_RESPONSE_INTERCEPTOR);
        }
        if (_0x353bf2.eagerRefreshThresholdMillis) {
          this.eagerRefreshThresholdMillis = _0x353bf2.eagerRefreshThresholdMillis;
        }
        this.forceRefreshOnFailure = _0x353bf2.forceRefreshOnFailure ?? false;
      }
      ["fetch"](..._0x2392d2) {
        let _0x3fee1f = _0x2392d2[0x0];
        let _0x424abc = _0x2392d2[0x1];
        let _0x3a27f9 = undefined;
        let _0x1db372 = new Headers();
        if (typeof _0x3fee1f === 'string') {
          _0x3a27f9 = new URL(_0x3fee1f);
        } else {
          if (_0x3fee1f instanceof URL) {
            _0x3a27f9 = _0x3fee1f;
          } else {
            if (_0x3fee1f && _0x3fee1f.url) {
              _0x3a27f9 = new URL(_0x3fee1f.url);
            }
          }
        }
        if (_0x3fee1f && typeof _0x3fee1f === 'object' && 'headers' in _0x3fee1f) {
          _0x5c6b89.Gaxios.mergeHeaders(_0x1db372, _0x3fee1f.headers);
        }
        if (_0x424abc) {
          _0x5c6b89.Gaxios.mergeHeaders(_0x1db372, new Headers(_0x424abc.headers));
        }
        if (typeof _0x3fee1f === "object" && !(_0x3fee1f instanceof URL)) {
          return this.request({
            ..._0x424abc,
            ..._0x3fee1f,
            'headers': _0x1db372,
            'url': _0x3a27f9
          });
        } else {
          return this.request({
            ..._0x424abc,
            'headers': _0x1db372,
            'url': _0x3a27f9
          });
        }
      }
      ["setCredentials"](_0x1397e7) {
        this.credentials = _0x1397e7;
      }
      ["addSharedMetadataHeaders"](_0x397a0c) {
        if (!_0x397a0c.has("x-goog-user-project") && this.quotaProjectId) {
          _0x397a0c.set('x-goog-user-project', this.quotaProjectId);
        }
        return _0x397a0c;
      }
      ["addUserProjectAndAuthHeaders"](_0x4bbc0c, _0x5071e0) {
        let _0x5c8979 = _0x5071e0.get('x-goog-user-project');
        let _0x237abd = _0x5071e0.get("authorization");
        if (_0x5c8979) {
          _0x4bbc0c.set("x-goog-user-project", _0x5c8979);
        }
        if (_0x237abd) {
          _0x4bbc0c.set("authorization", _0x237abd);
        }
        return _0x4bbc0c;
      }
      static ["log"] = _0x120736.log('auth');
      static ['DEFAULT_REQUEST_INTERCEPTOR'] = {
        'resolved': async O => {
          if (!O.headers.has('x-goog-api-client')) {
            let Z = process.version.replace(/^v/, '');
            O.headers.set("x-goog-api-client", "gl-node/" + Z);
          }
          let Y = O.headers.get("User-Agent");
          if (!Y) {
            O.headers.set("User-Agent", _0x4516cb.USER_AGENT);
          } else {
            if (!Y.includes(_0x4516cb.PRODUCT_NAME + '/')) {
              O.headers.set("User-Agent", Y + " " + _0x4516cb.USER_AGENT);
            }
          }
          try {
            let G = O[_0x211f0b.RequestMethodNameSymbol];
            let X = '' + Math.floor(Math.random() * 0x3e8);
            O[_0x211f0b.RequestLogIdSymbol] = X;
            let V = {
              'url': O.url,
              'headers': O.headers
            };
            if (G) {
              _0x211f0b.log.info("%s [%s] request %j", G, X, V);
            } else {
              _0x211f0b.log.info("[%s] request %j", X, V);
            }
          } catch (Z) {}
          return O;
        }
      };
      static ["DEFAULT_RESPONSE_INTERCEPTOR"] = {
        'resolved': async O => {
          try {
            let Y = O.config;
            let Z = Y[_0x211f0b.RequestMethodNameSymbol];
            let G = Y[_0x211f0b.RequestLogIdSymbol];
            if (Z) {
              _0x211f0b.log.info("%s [%s] response %j", Z, G, O.data);
            } else {
              _0x211f0b.log.info("[%s] response %j", G, O.data);
            }
          } catch (Y) {}
          return O;
        },
        'rejected': async O => {
          try {
            let Y = O.config;
            let Z = Y[_0x211f0b.RequestMethodNameSymbol];
            let G = Y[_0x211f0b.RequestLogIdSymbol];
            if (Z) {
              _0x211f0b.log.info("%s [%s] error %j", Z, G, O.response?.['data']);
            } else {
              _0x211f0b.log.error("[%s] error %j", G, O.response?.["data"]);
            }
          } catch (Y) {}
          throw O;
        }
      };
      static ["setMethodName"](_0x332e71, _0x53557c) {
        try {
          _0x332e71[_0x211f0b.RequestMethodNameSymbol] = _0x53557c;
        } catch (_0x819225) {}
      }
      static get ['RETRY_CONFIG']() {
        return {
          'retry': true,
          'retryConfig': {
            'httpMethodsToRetry': ['GET', 'PUT', "POST", "HEAD", "OPTIONS", "DELETE"]
          }
        };
      }
    }
    _0x555bd6.AuthClient = _0x211f0b;
  });
  var RS = y(_0xd40146 => {
    Object.defineProperty(_0xd40146, "__esModule", {
      'value': true
    });
    _0xd40146.LoginTicket = undefined;
    class _0x2a2332 {
      ["envelope"];
      ["payload"];
      constructor(_0x5e09aa, _0x428282) {
        this.envelope = _0x5e09aa;
        this.payload = _0x428282;
      }
      ["getEnvelope"]() {
        return this.envelope;
      }
      ['getPayload']() {
        return this.payload;
      }
      ["getUserId"]() {
        let _0x3e85c2 = this.getPayload();
        if (_0x3e85c2 && _0x3e85c2.sub) {
          return _0x3e85c2.sub;
        }
        return null;
      }
      ["getAttributes"]() {
        return {
          'envelope': this.getEnvelope(),
          'payload': this.getPayload()
        };
      }
    }
    _0xd40146.LoginTicket = _0x2a2332;
  });
  var lY = y(_0x5a9b19 => {
    Object.defineProperty(_0x5a9b19, "__esModule", {
      'value': true
    });
    _0x5a9b19.OAuth2Client = _0x5a9b19.ClientAuthentication = _0x5a9b19.CertificateFormat = _0x5a9b19.CodeChallengeMethod = undefined;
    var _0x4da70e = E3();
    var _0x2d7195 = e("querystring");
    var _0x39d0fc = e("stream");
    var _0x5c4b93 = Yh();
    var _0x1c4a6f = Uf();
    var _0x25c66a = LD();
    var _0x4290aa = J6();
    var _0x3e553f = RS();
    var _0x6cc40a;
    (function (_0x57325b) {
      _0x57325b.Plain = 'plain';
      _0x57325b.S256 = "S256";
    })(_0x6cc40a || (_0x5a9b19.CodeChallengeMethod = _0x6cc40a = {}));
    var _0x4e6f7d;
    (function (_0x21ce25) {
      _0x21ce25.PEM = "PEM";
      _0x21ce25.JWK = "JWK";
    })(_0x4e6f7d || (_0x5a9b19.CertificateFormat = _0x4e6f7d = {}));
    var _0x4cf380;
    (function (_0x256271) {
      _0x256271.ClientSecretPost = "ClientSecretPost";
      _0x256271.ClientSecretBasic = "ClientSecretBasic";
      _0x256271.None = "None";
    })(_0x4cf380 || (_0x5a9b19.ClientAuthentication = _0x4cf380 = {}));
    class _0x4da811 extends _0x4290aa.AuthClient {
      ['redirectUri'];
      ["certificateCache"] = {};
      ["certificateExpiry"] = null;
      ["certificateCacheFormat"] = _0x4e6f7d.PEM;
      ['refreshTokenPromises'] = new Map();
      ['endpoints'];
      ['issuers'];
      ['clientAuthentication'];
      ["_clientId"];
      ["_clientSecret"];
      ["refreshHandler"];
      constructor(_0x460e9c = {}, _0x5f53ec, _0x58ed2d) {
        super(typeof _0x460e9c === "object" ? _0x460e9c : {});
        if (typeof _0x460e9c !== "object") {
          _0x460e9c = {
            'clientId': _0x460e9c,
            'clientSecret': _0x5f53ec,
            'redirectUri': _0x58ed2d
          };
        }
        this._clientId = _0x460e9c.clientId || _0x460e9c.client_id;
        this._clientSecret = _0x460e9c.clientSecret || _0x460e9c.client_secret;
        this.redirectUri = _0x460e9c.redirectUri || _0x460e9c.redirect_uris?.[0x0];
        this.endpoints = {
          'tokenInfoUrl': "https://oauth2.googleapis.com/tokeninfo",
          'oauth2AuthBaseUrl': "https://accounts.google.com/o/oauth2/v2/auth",
          'oauth2TokenUrl': "https://oauth2.googleapis.com/token",
          'oauth2RevokeUrl': "https://oauth2.googleapis.com/revoke",
          'oauth2FederatedSignonPemCertsUrl': "https://www.googleapis.com/oauth2/v1/certs",
          'oauth2FederatedSignonJwkCertsUrl': "https://www.googleapis.com/oauth2/v3/certs",
          'oauth2IapPublicKeyUrl': "https://www.gstatic.com/iap/verify/public_key",
          ..._0x460e9c.endpoints
        };
        this.clientAuthentication = _0x460e9c.clientAuthentication || _0x4cf380.ClientSecretPost;
        this.issuers = _0x460e9c.issuers || ["accounts.google.com", 'https://accounts.google.com', this.universeDomain];
      }
      static ['GOOGLE_TOKEN_INFO_URL'] = 'https://oauth2.googleapis.com/tokeninfo';
      static ["CLOCK_SKEW_SECS_"] = 0x12c;
      static ["DEFAULT_MAX_TOKEN_LIFETIME_SECS_"] = 0x15180;
      ["generateAuthUrl"](_0x4e0447 = {}) {
        if (_0x4e0447.code_challenge_method && !_0x4e0447.code_challenge) {
          throw Error("If a code_challenge_method is provided, code_challenge must be included.");
        }
        _0x4e0447.response_type = _0x4e0447.response_type || "code";
        _0x4e0447.client_id = _0x4e0447.client_id || this._clientId;
        _0x4e0447.redirect_uri = _0x4e0447.redirect_uri || this.redirectUri;
        if (Array.isArray(_0x4e0447.scope)) {
          _0x4e0447.scope = _0x4e0447.scope.join(" ");
        }
        return this.endpoints.oauth2AuthBaseUrl.toString() + '?' + _0x2d7195.stringify(_0x4e0447);
      }
      ['generateCodeVerifier']() {
        throw Error("generateCodeVerifier is removed, please use generateCodeVerifierAsync instead.");
      }
      async ["generateCodeVerifierAsync"]() {
        0x0;
        let _0x4f7e59 = _0x25c66a.createCrypto();
        let _0x58eaf8 = _0x4f7e59.randomBytesBase64(0x60).replace(/\+/g, '~').replace(/=/g, '_').replace(/\//g, '-');
        let _0xf105b0 = (await _0x4f7e59.sha256DigestBase64(_0x58eaf8)).split('=')[0x0].replace(/\+/g, '-').replace(/\//g, '_');
        return {
          'codeVerifier': _0x58eaf8,
          'codeChallenge': _0xf105b0
        };
      }
      ['getToken'](_0x4cc7d9, _0x47d0cc) {
        let _0x1d96d1 = typeof _0x4cc7d9 === 'string' ? {
          'code': _0x4cc7d9
        } : _0x4cc7d9;
        if (_0x47d0cc) {
          this.getTokenAsync(_0x1d96d1).then(_0x1bdf78 => _0x47d0cc(null, _0x1bdf78.tokens, _0x1bdf78.res), _0x3c8e0b => _0x47d0cc(_0x3c8e0b, null, _0x3c8e0b.response));
        } else {
          return this.getTokenAsync(_0x1d96d1);
        }
      }
      async ['getTokenAsync'](_0x45aba4) {
        let _0xc5bc02 = this.endpoints.oauth2TokenUrl.toString();
        let _0x4f8f49 = new Headers();
        let _0x7e74a3 = {
          'client_id': _0x45aba4.client_id || this._clientId,
          'code_verifier': _0x45aba4.codeVerifier,
          'code': _0x45aba4.code,
          'grant_type': "authorization_code",
          'redirect_uri': _0x45aba4.redirect_uri || this.redirectUri
        };
        if (this.clientAuthentication === _0x4cf380.ClientSecretBasic) {
          let _0x161780 = Buffer.from(this._clientId + ':' + this._clientSecret);
          _0x4f8f49.set('authorization', "Basic " + _0x161780.toString('base64'));
        }
        if (this.clientAuthentication === _0x4cf380.ClientSecretPost) {
          _0x7e74a3.client_secret = this._clientSecret;
        }
        0x0;
        let _0x1737dd = {
          ..._0x4da811.RETRY_CONFIG,
          'method': "POST",
          'url': _0xc5bc02,
          'data': new URLSearchParams(_0x1c4a6f.removeUndefinedValuesInObject(_0x7e74a3)),
          'headers': _0x4f8f49
        };
        _0x4290aa.AuthClient.setMethodName(_0x1737dd, "getTokenAsync");
        let _0x53f69e = await this.transporter.request(_0x1737dd);
        let _0x4eba18 = _0x53f69e.data;
        if (_0x53f69e.data && _0x53f69e.data.expires_in) {
          _0x4eba18.expiry_date = new Date().getTime() + _0x53f69e.data.expires_in * 0x3e8;
          delete _0x4eba18.expires_in;
        }
        this.emit('tokens', _0x4eba18);
        return {
          'tokens': _0x4eba18,
          'res': _0x53f69e
        };
      }
      async ["refreshToken"](_0x4375ce) {
        if (!_0x4375ce) {
          return this.refreshTokenNoCache(_0x4375ce);
        }
        if (this.refreshTokenPromises.has(_0x4375ce)) {
          return this.refreshTokenPromises.get(_0x4375ce);
        }
        let _0x2cc1cf = this.refreshTokenNoCache(_0x4375ce).then(_0x19628e => {
          this.refreshTokenPromises["delete"](_0x4375ce);
          return _0x19628e;
        }, _0x181389 => {
          this.refreshTokenPromises["delete"](_0x4375ce);
          throw _0x181389;
        });
        this.refreshTokenPromises.set(_0x4375ce, _0x2cc1cf);
        return _0x2cc1cf;
      }
      async ["refreshTokenNoCache"](_0x588309) {
        if (!_0x588309) {
          throw Error("No refresh token is set.");
        }
        let _0x127ea9 = this.endpoints.oauth2TokenUrl.toString();
        let _0x34fa83 = {
          'refresh_token': _0x588309,
          'client_id': this._clientId,
          'client_secret': this._clientSecret,
          'grant_type': "refresh_token"
        };
        let _0x2081ee;
        try {
          0x0;
          let _0x167677 = {
            ..._0x4da811.RETRY_CONFIG,
            'method': 'POST',
            'url': _0x127ea9,
            'data': new URLSearchParams(_0x1c4a6f.removeUndefinedValuesInObject(_0x34fa83))
          };
          _0x4290aa.AuthClient.setMethodName(_0x167677, "refreshTokenNoCache");
          _0x2081ee = await this.transporter.request(_0x167677);
        } catch (_0x5c5a09) {
          if (_0x5c5a09 instanceof _0x4da70e.GaxiosError && _0x5c5a09.message === "invalid_grant" && _0x5c5a09.response?.["data"] && /ReAuth/i.test(_0x5c5a09.response.data.error_description)) {
            _0x5c5a09.message = JSON.stringify(_0x5c5a09.response.data);
          }
          throw _0x5c5a09;
        }
        let _0x2ffae9 = _0x2081ee.data;
        if (_0x2081ee.data && _0x2081ee.data.expires_in) {
          _0x2ffae9.expiry_date = new Date().getTime() + _0x2081ee.data.expires_in * 0x3e8;
          delete _0x2ffae9.expires_in;
        }
        this.emit("tokens", _0x2ffae9);
        return {
          'tokens': _0x2ffae9,
          'res': _0x2081ee
        };
      }
      ["refreshAccessToken"](_0x2c79b1) {
        if (_0x2c79b1) {
          this.refreshAccessTokenAsync().then(_0xbb09f7 => _0x2c79b1(null, _0xbb09f7.credentials, _0xbb09f7.res), _0x2c79b1);
        } else {
          return this.refreshAccessTokenAsync();
        }
      }
      async ["refreshAccessTokenAsync"]() {
        let _0x463c50 = await this.refreshToken(this.credentials.refresh_token);
        let _0x5bca65 = _0x463c50.tokens;
        _0x5bca65.refresh_token = this.credentials.refresh_token;
        this.credentials = _0x5bca65;
        return {
          'credentials': this.credentials,
          'res': _0x463c50.res
        };
      }
      ["getAccessToken"](_0x217ee7) {
        if (_0x217ee7) {
          this.getAccessTokenAsync().then(_0xd96106 => _0x217ee7(null, _0xd96106.token, _0xd96106.res), _0x217ee7);
        } else {
          return this.getAccessTokenAsync();
        }
      }
      async ['getAccessTokenAsync']() {
        if (!this.credentials.access_token || this.isTokenExpiring()) {
          if (!this.credentials.refresh_token) {
            if (this.refreshHandler) {
              let _0x30c628 = await this.processAndValidateRefreshHandler();
              if (_0x30c628?.["access_token"]) {
                this.setCredentials(_0x30c628);
                return {
                  'token': this.credentials.access_token
                };
              }
            } else {
              throw Error("No refresh token or refresh handler callback is set.");
            }
          }
          let _0x555edd = await this.refreshAccessTokenAsync();
          if (!_0x555edd.credentials || _0x555edd.credentials && !_0x555edd.credentials.access_token) {
            throw Error("Could not refresh access token.");
          }
          return {
            'token': _0x555edd.credentials.access_token,
            'res': _0x555edd.res
          };
        } else {
          return {
            'token': this.credentials.access_token
          };
        }
      }
      async ['getRequestHeaders'](_0x1088c0) {
        return (await this.getRequestMetadataAsync(_0x1088c0)).headers;
      }
      async ['getRequestMetadataAsync'](_0x1d5412) {
        let _0x4b55af = this.credentials;
        if (!_0x4b55af.access_token && !_0x4b55af.refresh_token && !this.apiKey && !this.refreshHandler) {
          throw Error("No access, refresh token, API key or refresh handler callback is set.");
        }
        if (_0x4b55af.access_token && !this.isTokenExpiring()) {
          _0x4b55af.token_type = _0x4b55af.token_type || "Bearer";
          let _0x469e23 = new Headers({
            'authorization': _0x4b55af.token_type + " " + _0x4b55af.access_token
          });
          return {
            'headers': this.addSharedMetadataHeaders(_0x469e23)
          };
        }
        if (this.refreshHandler) {
          let _0x290923 = await this.processAndValidateRefreshHandler();
          if (_0x290923?.["access_token"]) {
            this.setCredentials(_0x290923);
            let _0x2457d2 = new Headers({
              'authorization': "Bearer " + this.credentials.access_token
            });
            return {
              'headers': this.addSharedMetadataHeaders(_0x2457d2)
            };
          }
        }
        if (this.apiKey) {
          return {
            'headers': new Headers({
              'X-Goog-Api-Key': this.apiKey
            })
          };
        }
        let _0x403d62 = null;
        let _0x5f5c0c = null;
        try {
          _0x403d62 = await this.refreshToken(_0x4b55af.refresh_token);
          _0x5f5c0c = _0x403d62.tokens;
        } catch (_0xcf9834) {
          if (_0xcf9834.response && (_0xcf9834.response.status === 0x193 || _0xcf9834.response.status === 0x194)) {
            _0xcf9834.message = "Could not refresh access token: " + _0xcf9834.message;
          }
          throw _0xcf9834;
        }
        let _0x28aa1e = this.credentials;
        _0x28aa1e.token_type = _0x28aa1e.token_type || "Bearer";
        _0x5f5c0c.refresh_token = _0x28aa1e.refresh_token;
        this.credentials = _0x5f5c0c;
        let _0x58e0a0 = new Headers({
          'authorization': _0x28aa1e.token_type + " " + _0x5f5c0c.access_token
        });
        return {
          'headers': this.addSharedMetadataHeaders(_0x58e0a0),
          'res': _0x403d62.res
        };
      }
      static ["getRevokeTokenUrl"](_0x3ac8f5) {
        return new _0x4da811().getRevokeTokenURL(_0x3ac8f5).toString();
      }
      ["getRevokeTokenURL"](_0x43387b) {
        let _0x5e6887 = new URL(this.endpoints.oauth2RevokeUrl);
        _0x5e6887.searchParams.append("token", _0x43387b);
        return _0x5e6887;
      }
      ['revokeToken'](_0x7d2694, _0x45dcd8) {
        let _0xa042a5 = {
          ..._0x4da811.RETRY_CONFIG,
          'url': this.getRevokeTokenURL(_0x7d2694).toString(),
          'method': 'POST'
        };
        _0x4290aa.AuthClient.setMethodName(_0xa042a5, "revokeToken");
        if (_0x45dcd8) {
          this.transporter.request(_0xa042a5).then(_0x13ca79 => _0x45dcd8(null, _0x13ca79), _0x45dcd8);
        } else {
          return this.transporter.request(_0xa042a5);
        }
      }
      ["revokeCredentials"](_0x4fcb9b) {
        if (_0x4fcb9b) {
          this.revokeCredentialsAsync().then(_0x5c6559 => _0x4fcb9b(null, _0x5c6559), _0x4fcb9b);
        } else {
          return this.revokeCredentialsAsync();
        }
      }
      async ["revokeCredentialsAsync"]() {
        let _0x5a8e24 = this.credentials.access_token;
        this.credentials = {};
        if (_0x5a8e24) {
          return this.revokeToken(_0x5a8e24);
        } else {
          throw Error("No access token to revoke.");
        }
      }
      ["request"](_0x3e1a17, _0x5bfe7f) {
        if (_0x5bfe7f) {
          this.requestAsync(_0x3e1a17).then(_0x552f34 => _0x5bfe7f(null, _0x552f34), _0x301c51 => {
            return _0x5bfe7f(_0x301c51, _0x301c51.response);
          });
        } else {
          return this.requestAsync(_0x3e1a17);
        }
      }
      async ["requestAsync"](_0x33e0f5, _0x3a1102 = false) {
        try {
          let _0x3d1b76 = await this.getRequestMetadataAsync();
          _0x33e0f5.headers = _0x4da70e.Gaxios.mergeHeaders(_0x33e0f5.headers);
          this.addUserProjectAndAuthHeaders(_0x33e0f5.headers, _0x3d1b76.headers);
          if (this.apiKey) {
            _0x33e0f5.headers.set("X-Goog-Api-Key", this.apiKey);
          }
          return await this.transporter.request(_0x33e0f5);
        } catch (_0x4e68c9) {
          let _0x4054c2 = _0x4e68c9.response;
          if (_0x4054c2) {
            let _0x4676e1 = _0x4054c2.status;
            let _0x26ce43 = this.credentials && this.credentials.access_token && this.credentials.refresh_token && (!this.credentials.expiry_date || this.forceRefreshOnFailure);
            let _0x44a646 = this.credentials && this.credentials.access_token && !this.credentials.refresh_token && (!this.credentials.expiry_date || this.forceRefreshOnFailure) && this.refreshHandler;
            let _0x9af8ec = _0x4054c2.config.data instanceof _0x39d0fc.Readable;
            let _0x47dfe3 = _0x4676e1 === 0x191 || _0x4676e1 === 0x193;
            if (!_0x3a1102 && _0x47dfe3 && !_0x9af8ec && _0x26ce43) {
              await this.refreshAccessTokenAsync();
              return this.requestAsync(_0x33e0f5, true);
            } else {
              if (!_0x3a1102 && _0x47dfe3 && !_0x9af8ec && _0x44a646) {
                let _0x2e31a2 = await this.processAndValidateRefreshHandler();
                if (_0x2e31a2?.["access_token"]) {
                  this.setCredentials(_0x2e31a2);
                }
                return this.requestAsync(_0x33e0f5, true);
              }
            }
          }
          throw _0x4e68c9;
        }
      }
      ["verifyIdToken"](_0x529bc3, _0x1db7c4) {
        if (_0x1db7c4 && typeof _0x1db7c4 !== "function") {
          throw Error("This method accepts an options object as the first parameter, which includes the idToken, audience, and maxExpiry.");
        }
        if (_0x1db7c4) {
          this.verifyIdTokenAsync(_0x529bc3).then(_0x40a1ca => _0x1db7c4(null, _0x40a1ca), _0x1db7c4);
        } else {
          return this.verifyIdTokenAsync(_0x529bc3);
        }
      }
      async ['verifyIdTokenAsync'](_0x151fac) {
        if (!_0x151fac.idToken) {
          throw Error("The verifyIdToken method requires an ID Token");
        }
        let _0x2d2bbc = await this.getFederatedSignonCertsAsync();
        return await this.verifySignedJwtWithCertsAsync(_0x151fac.idToken, _0x2d2bbc.certs, _0x151fac.audience, this.issuers, _0x151fac.maxExpiry);
      }
      async ["getTokenInfo"](_0x156ab2) {
        let {
          data: _0x30dcce
        } = await this.transporter.request({
          ..._0x4da811.RETRY_CONFIG,
          'method': 'POST',
          'headers': {
            'content-type': "application/x-www-form-urlencoded;charset=UTF-8",
            'authorization': "Bearer " + _0x156ab2
          },
          'url': this.endpoints.tokenInfoUrl.toString()
        });
        let _0xe7bedc = Object.assign({
          'expiry_date': new Date().getTime() + _0x30dcce.expires_in * 0x3e8,
          'scopes': _0x30dcce.scope.split(" ")
        }, _0x30dcce);
        delete _0xe7bedc.expires_in;
        delete _0xe7bedc.scope;
        return _0xe7bedc;
      }
      ["getFederatedSignonCerts"](_0x12c6c0) {
        if (_0x12c6c0) {
          this.getFederatedSignonCertsAsync().then(_0x49c419 => _0x12c6c0(null, _0x49c419.certs, _0x49c419.res), _0x12c6c0);
        } else {
          return this.getFederatedSignonCertsAsync();
        }
      }
      async ['getFederatedSignonCertsAsync']() {
        let _0x440bd5 = new Date().getTime();
        0x0;
        let _0x38981b = _0x25c66a.hasBrowserCrypto() ? _0x4e6f7d.JWK : _0x4e6f7d.PEM;
        if (this.certificateExpiry && _0x440bd5 < this.certificateExpiry.getTime() && this.certificateCacheFormat === _0x38981b) {
          return {
            'certs': this.certificateCache,
            'format': _0x38981b
          };
        }
        let _0x31c04d;
        let _0x3be6c5;
        switch (_0x38981b) {
          case _0x4e6f7d.PEM:
            _0x3be6c5 = this.endpoints.oauth2FederatedSignonPemCertsUrl.toString();
            break;
          case _0x4e6f7d.JWK:
            _0x3be6c5 = this.endpoints.oauth2FederatedSignonJwkCertsUrl.toString();
            break;
          default:
            throw Error("Unsupported certificate format " + _0x38981b);
        }
        try {
          let _0x3a1d5f = {
            ..._0x4da811.RETRY_CONFIG,
            'url': _0x3be6c5
          };
          _0x4290aa.AuthClient.setMethodName(_0x3a1d5f, "getFederatedSignonCertsAsync");
          _0x31c04d = await this.transporter.request(_0x3a1d5f);
        } catch (_0x1583e6) {
          if (_0x1583e6 instanceof Error) {
            _0x1583e6.message = "Failed to retrieve verification certificates: " + _0x1583e6.message;
          }
          throw _0x1583e6;
        }
        let _0x425d0e = _0x31c04d?.["headers"]["get"]("cache-control");
        let _0x16935d = -0x1;
        if (_0x425d0e) {
          let _0x13af49 = /max-age=(?<maxAge>[0-9]+)/.exec(_0x425d0e)?.["groups"]?.["maxAge"];
          if (_0x13af49) {
            _0x16935d = Number(_0x13af49) * 0x3e8;
          }
        }
        let _0x4570fd = {};
        switch (_0x38981b) {
          case _0x4e6f7d.PEM:
            _0x4570fd = _0x31c04d.data;
            break;
          case _0x4e6f7d.JWK:
            for (let _0x223981 of _0x31c04d.data.keys) _0x4570fd[_0x223981.kid] = _0x223981;
            break;
          default:
            throw Error("Unsupported certificate format " + _0x38981b);
        }
        let _0x2eb118 = new Date();
        this.certificateExpiry = _0x16935d === -0x1 ? null : new Date(_0x2eb118.getTime() + _0x16935d);
        this.certificateCache = _0x4570fd;
        this.certificateCacheFormat = _0x38981b;
        return {
          'certs': _0x4570fd,
          'format': _0x38981b,
          'res': _0x31c04d
        };
      }
      ["getIapPublicKeys"](_0xeacc1c) {
        if (_0xeacc1c) {
          this.getIapPublicKeysAsync().then(_0x44546b => _0xeacc1c(null, _0x44546b.pubkeys, _0x44546b.res), _0xeacc1c);
        } else {
          return this.getIapPublicKeysAsync();
        }
      }
      async ["getIapPublicKeysAsync"]() {
        let _0x4cb413;
        let _0x13ce50 = this.endpoints.oauth2IapPublicKeyUrl.toString();
        try {
          let _0x462629 = {
            ..._0x4da811.RETRY_CONFIG,
            'url': _0x13ce50
          };
          _0x4290aa.AuthClient.setMethodName(_0x462629, "getIapPublicKeysAsync");
          _0x4cb413 = await this.transporter.request(_0x462629);
        } catch (_0x34c564) {
          if (_0x34c564 instanceof Error) {
            _0x34c564.message = "Failed to retrieve verification certificates: " + _0x34c564.message;
          }
          throw _0x34c564;
        }
        return {
          'pubkeys': _0x4cb413.data,
          'res': _0x4cb413
        };
      }
      ["verifySignedJwtWithCerts"]() {
        throw Error("verifySignedJwtWithCerts is removed, please use verifySignedJwtWithCertsAsync instead.");
      }
      async ['verifySignedJwtWithCertsAsync'](_0xe60d0b, _0x377b5e, _0x1bbaa3, _0x531e21, _0x1da61c) {
        0x0;
        let _0xa0e7dd = _0x25c66a.createCrypto();
        if (!_0x1da61c) {
          _0x1da61c = _0x4da811.DEFAULT_MAX_TOKEN_LIFETIME_SECS_;
        }
        let _0x4a404b = _0xe60d0b.split('.');
        if (_0x4a404b.length !== 0x3) {
          throw Error("Wrong number of segments in token: " + _0xe60d0b);
        }
        let _0x2ff0f5 = _0x4a404b[0x0] + '.' + _0x4a404b[0x1];
        let _0x1fd059 = _0x4a404b[0x2];
        let _0x329c1f;
        let _0x57cdec;
        try {
          _0x329c1f = JSON.parse(_0xa0e7dd.decodeBase64StringUtf8(_0x4a404b[0x0]));
        } catch (_0x2634f4) {
          if (_0x2634f4 instanceof Error) {
            _0x2634f4.message = "Can't parse token envelope: " + _0x4a404b[0x0] + "': " + _0x2634f4.message;
          }
          throw _0x2634f4;
        }
        if (!_0x329c1f) {
          throw Error("Can't parse token envelope: " + _0x4a404b[0x0]);
        }
        try {
          _0x57cdec = JSON.parse(_0xa0e7dd.decodeBase64StringUtf8(_0x4a404b[0x1]));
        } catch (_0x436f56) {
          if (_0x436f56 instanceof Error) {
            _0x436f56.message = "Can't parse token payload '" + _0x4a404b[0x0];
          }
          throw _0x436f56;
        }
        if (!_0x57cdec) {
          throw Error("Can't parse token payload: " + _0x4a404b[0x1]);
        }
        if (!Object.prototype.hasOwnProperty.call(_0x377b5e, _0x329c1f.kid)) {
          throw Error("No pem found for envelope: " + JSON.stringify(_0x329c1f));
        }
        let _0x415fc5 = _0x377b5e[_0x329c1f.kid];
        if (_0x329c1f.alg === "ES256") {
          _0x1fd059 = _0x5c4b93.joseToDer(_0x1fd059, "ES256").toString('base64');
        }
        if (!(await _0xa0e7dd.verify(_0x415fc5, _0x2ff0f5, _0x1fd059))) {
          throw Error("Invalid token signature: " + _0xe60d0b);
        }
        if (!_0x57cdec.iat) {
          throw Error("No issue time in token: " + JSON.stringify(_0x57cdec));
        }
        if (!_0x57cdec.exp) {
          throw Error("No expiration time in token: " + JSON.stringify(_0x57cdec));
        }
        let _0x3571db = Number(_0x57cdec.iat);
        if (isNaN(_0x3571db)) {
          throw Error("iat field using invalid format");
        }
        let _0x5caf69 = Number(_0x57cdec.exp);
        if (isNaN(_0x5caf69)) {
          throw Error("exp field using invalid format");
        }
        let _0xdcfa6e = new Date().getTime() / 0x3e8;
        if (_0x5caf69 >= _0xdcfa6e + _0x1da61c) {
          throw Error("Expiration time too far in future: " + JSON.stringify(_0x57cdec));
        }
        let _0x568661 = _0x3571db - _0x4da811.CLOCK_SKEW_SECS_;
        let _0x8c74c4 = _0x5caf69 + _0x4da811.CLOCK_SKEW_SECS_;
        if (_0xdcfa6e < _0x568661) {
          throw Error("Token used too early, " + _0xdcfa6e + " < " + _0x568661 + ": " + JSON.stringify(_0x57cdec));
        }
        if (_0xdcfa6e > _0x8c74c4) {
          throw Error("Token used too late, " + _0xdcfa6e + " > " + _0x8c74c4 + ": " + JSON.stringify(_0x57cdec));
        }
        if (_0x531e21 && _0x531e21.indexOf(_0x57cdec.iss) < 0x0) {
          throw Error("Invalid issuer, expected one of [" + _0x531e21 + "], but got " + _0x57cdec.iss);
        }
        if (typeof _0x1bbaa3 < 'u' && _0x1bbaa3 !== null) {
          let _0x2a5b8c = _0x57cdec.aud;
          let _0x357779 = false;
          if (_0x1bbaa3.constructor === Array) {
            _0x357779 = _0x1bbaa3.indexOf(_0x2a5b8c) > -0x1;
          } else {
            _0x357779 = _0x2a5b8c === _0x1bbaa3;
          }
          if (!_0x357779) {
            throw Error("Wrong recipient, payload audience != requiredAudience");
          }
        }
        return new _0x3e553f.LoginTicket(_0x329c1f, _0x57cdec);
      }
      async ["processAndValidateRefreshHandler"]() {
        if (this.refreshHandler) {
          let _0x3c10ac = await this.refreshHandler();
          if (!_0x3c10ac.access_token) {
            throw Error("No access token is returned by the refreshHandler callback.");
          }
          return _0x3c10ac;
        }
        return;
      }
      ["isTokenExpiring"]() {
        let _0x4c473d = this.credentials.expiry_date;
        return _0x4c473d ? _0x4c473d <= new Date().getTime() + this.eagerRefreshThresholdMillis : false;
      }
    }
    _0x5a9b19.OAuth2Client = _0x4da811;
  });
  var jS = y(_0x2d6222 => {
    Object.defineProperty(_0x2d6222, "__esModule", {
      'value': true
    });
    _0x2d6222.Compute = undefined;
    var _0x2c4b2b = E3();
    var _0x5abc1a = ID();
    var _0x4323a7 = lY();
    class _0x43e464 extends _0x4323a7.OAuth2Client {
      ["serviceAccountEmail"];
      ["scopes"];
      constructor(_0x7e0212 = {}) {
        super(_0x7e0212);
        this.credentials = {
          'expiry_date': 0x1,
          'refresh_token': "compute-placeholder"
        };
        this.serviceAccountEmail = _0x7e0212.serviceAccountEmail || 'default';
        this.scopes = Array.isArray(_0x7e0212.scopes) ? _0x7e0212.scopes : _0x7e0212.scopes ? [_0x7e0212.scopes] : [];
      }
      async ["refreshTokenNoCache"]() {
        let _0x513023 = "service-accounts/" + this.serviceAccountEmail + "/token";
        let _0x26af58;
        try {
          let _0x4e6c89 = {
            'property': _0x513023
          };
          if (this.scopes.length > 0x0) {
            _0x4e6c89.params = {
              'scopes': this.scopes.join(',')
            };
          }
          _0x26af58 = await _0x5abc1a.instance(_0x4e6c89);
        } catch (_0x310715) {
          if (_0x310715 instanceof _0x2c4b2b.GaxiosError) {
            _0x310715.message = "Could not refresh access token: " + _0x310715.message;
            this.wrapError(_0x310715);
          }
          throw _0x310715;
        }
        if (_0x26af58 && _0x26af58.expires_in) {
          _0x26af58.expiry_date = new Date().getTime() + _0x26af58.expires_in * 0x3e8;
          delete _0x26af58.expires_in;
        }
        this.emit("tokens", _0x26af58);
        return {
          'tokens': _0x26af58,
          'res': null
        };
      }
      async ["fetchIdToken"](_0x48b594) {
        let _0x381d32 = 'service-accounts/' + this.serviceAccountEmail + "/identity?format=full&audience=" + _0x48b594;
        let _0x836f5;
        try {
          let _0x3215c2 = {
            'property': _0x381d32
          };
          _0x836f5 = await _0x5abc1a.instance(_0x3215c2);
        } catch (_0x21e5ad) {
          if (_0x21e5ad instanceof Error) {
            _0x21e5ad.message = "Could not fetch ID token: " + _0x21e5ad.message;
          }
          throw _0x21e5ad;
        }
        return _0x836f5;
      }
      ["wrapError"](_0x45e27c) {
        let _0x5b4ab2 = _0x45e27c.response;
        if (_0x5b4ab2 && _0x5b4ab2.status) {
          _0x45e27c.status = _0x5b4ab2.status;
          if (_0x5b4ab2.status === 0x193) {
            _0x45e27c.message = "A Forbidden error was returned while attempting to retrieve an access token for the Compute Engine built-in service account. This may be because the Compute Engine instance does not have the correct permission scopes specified: " + _0x45e27c.message;
          } else {
            if (_0x5b4ab2.status === 0x194) {
              _0x45e27c.message = "A Not Found error was returned while attempting to retrieve an accesstoken for the Compute Engine built-in service account. This may be because the Compute Engine instance does not have any permission scopes specified: " + _0x45e27c.message;
            }
          }
        }
      }
    }
    _0x2d6222.Compute = _0x43e464;
  });
  var lS = y(_0x2dc892 => {
    Object.defineProperty(_0x2dc892, "__esModule", {
      'value': true
    });
    _0x2dc892.IdTokenClient = undefined;
    var _0x74fd6f = lY();
    class _0x460a8a extends _0x74fd6f.OAuth2Client {
      ["targetAudience"];
      ["idTokenProvider"];
      constructor(_0x554eda) {
        super(_0x554eda);
        this.targetAudience = _0x554eda.targetAudience;
        this.idTokenProvider = _0x554eda.idTokenProvider;
      }
      async ["getRequestMetadataAsync"]() {
        if (!this.credentials.id_token || !this.credentials.expiry_date || this.isTokenExpiring()) {
          let _0x113b5a = await this.idTokenProvider.fetchIdToken(this.targetAudience);
          this.credentials = {
            'id_token': _0x113b5a,
            'expiry_date': this.getIdTokenExpiryDate(_0x113b5a)
          };
        }
        return {
          'headers': new Headers({
            'authorization': "Bearer " + this.credentials.id_token
          })
        };
      }
      ["getIdTokenExpiryDate"](_0xdd44e0) {
        let _0x306a9e = _0xdd44e0.split('.')[0x1];
        if (_0x306a9e) {
          return JSON.parse(Buffer.from(_0x306a9e, "base64").toString("ascii")).exp * 0x3e8;
        }
      }
    }
    _0x2dc892.IdTokenClient = _0x460a8a;
  });
  var nS = y(_0x4b6ffd => {
    Object.defineProperty(_0x4b6ffd, "__esModule", {
      'value': true
    });
    _0x4b6ffd.GCPEnv = undefined;
    _0x4b6ffd.clear = _0x155150;
    _0x4b6ffd.getEnv = _0x56cfee;
    var _0x41a0a9 = ID();
    var _0x278f28;
    (function (_0x8a071d) {
      _0x8a071d.APP_ENGINE = "APP_ENGINE";
      _0x8a071d.KUBERNETES_ENGINE = "KUBERNETES_ENGINE";
      _0x8a071d.CLOUD_FUNCTIONS = 'CLOUD_FUNCTIONS';
      _0x8a071d.COMPUTE_ENGINE = "COMPUTE_ENGINE";
      _0x8a071d.CLOUD_RUN = "CLOUD_RUN";
      _0x8a071d.CLOUD_RUN_JOBS = 'CLOUD_RUN_JOBS';
      _0x8a071d.NONE = 'NONE';
    })(_0x278f28 || (_0x4b6ffd.GCPEnv = _0x278f28 = {}));
    var _0x4fa9b7;
    function _0x155150() {
      _0x4fa9b7 = undefined;
    }
    async function _0x56cfee() {
      if (_0x4fa9b7) {
        return _0x4fa9b7;
      }
      _0x4fa9b7 = _0x270874();
      return _0x4fa9b7;
    }
    async function _0x270874() {
      let _0x11552a = _0x278f28.NONE;
      if (_0x2c9e3c()) {
        _0x11552a = _0x278f28.APP_ENGINE;
      } else {
        if (_0x5f3fc0()) {
          _0x11552a = _0x278f28.CLOUD_FUNCTIONS;
        } else {
          if (await _0x34fbbd()) {
            if (await _0x12a676()) {
              _0x11552a = _0x278f28.KUBERNETES_ENGINE;
            } else {
              if (_0x26fd4()) {
                _0x11552a = _0x278f28.CLOUD_RUN;
              } else {
                if (_0x43013e()) {
                  _0x11552a = _0x278f28.CLOUD_RUN_JOBS;
                } else {
                  _0x11552a = _0x278f28.COMPUTE_ENGINE;
                }
              }
            }
          } else {
            _0x11552a = _0x278f28.NONE;
          }
        }
      }
      return _0x11552a;
    }
    function _0x2c9e3c() {
      return !!(process.env.GAE_SERVICE || process.env.GAE_MODULE_NAME);
    }
    function _0x5f3fc0() {
      return !!(process.env.FUNCTION_NAME || process.env.FUNCTION_TARGET);
    }
    function _0x26fd4() {
      return !!process.env.K_CONFIGURATION;
    }
    function _0x43013e() {
      return !!process.env.CLOUD_RUN_JOB;
    }
    async function _0x12a676() {
      try {
        await _0x41a0a9.instance("attributes/cluster-name");
        return true;
      } catch (_0x5ad88f) {
        return false;
      }
    }
    async function _0x34fbbd() {
      return _0x41a0a9.isAvailable();
    }
  });
  var bS = y((_0xa30b56, _0x5a135c) => {
    var _0x334cf2 = Sf().Buffer;
    var _0x58c9ee = e("stream");
    var _0x273d07 = e('util');
    function _0x315c4f(_0x16594a) {
      this.buffer = null;
      this.writable = true;
      this.readable = true;
      if (!_0x16594a) {
        this.buffer = _0x334cf2.alloc(0x0);
        return this;
      }
      if (typeof _0x16594a.pipe === "function") {
        this.buffer = _0x334cf2.alloc(0x0);
        _0x16594a.pipe(this);
        return this;
      }
      if (_0x16594a.length || typeof _0x16594a === "object") {
        this.buffer = _0x16594a;
        this.writable = false;
        process.nextTick(function () {
          this.emit("end", _0x16594a);
          this.readable = false;
          this.emit("close");
        }.bind(this));
        return this;
      }
      throw TypeError("Unexpected data type (" + typeof _0x16594a + ')');
    }
    _0x273d07.inherits(_0x315c4f, _0x58c9ee);
    _0x315c4f.prototype.write = function (_0x4606f1) {
      this.buffer = _0x334cf2.concat([this.buffer, _0x334cf2.from(_0x4606f1)]);
      this.emit('data', _0x4606f1);
    };
    _0x315c4f.prototype.end = function (_0x299424) {
      if (_0x299424) {
        this.write(_0x299424);
      }
      this.emit("end", _0x299424);
      this.emit('close');
      this.writable = false;
      this.readable = false;
    };
    _0x5a135c.exports = _0x315c4f;
  });
  var cS = y((_0x3be842, _0x4e1814) => {
    var _0x3602f6 = e("buffer").Buffer;
    var _0x4b95ca = e("buffer").SlowBuffer;
    _0x4e1814.exports = _0x5b67d2;
    function _0x5b67d2(_0x307794, _0x7eff94) {
      if (!_0x3602f6.isBuffer(_0x307794) || !_0x3602f6.isBuffer(_0x7eff94)) {
        return false;
      }
      if (_0x307794.length !== _0x7eff94.length) {
        return false;
      }
      var _0x4a0239 = 0x0;
      for (var _0x57327d = 0x0; _0x57327d < _0x307794.length; _0x57327d++) {
        _0x4a0239 |= _0x307794[_0x57327d] ^ _0x7eff94[_0x57327d];
      }
      return _0x4a0239 === 0x0;
    }
    _0x5b67d2.install = function () {
      _0x3602f6.prototype.equal = _0x4b95ca.prototype.equal = function (_0x105afe) {
        return _0x5b67d2(this, _0x105afe);
      };
    };
    var _0x2f517b = _0x3602f6.prototype.equal;
    var _0x2575e0 = _0x4b95ca.prototype.equal;
    _0x5b67d2.restore = function () {
      _0x3602f6.prototype.equal = _0x2f517b;
      _0x4b95ca.prototype.equal = _0x2575e0;
    };
  });
  var mS = y((_0x595381, _0x4f34a1) => {
    var _0x4bf174 = Sf().Buffer;
    var _0x30ac6f = e("crypto");
    var _0x2e625b = Yh();
    var _0x524183 = e("util");
    var _0xfa698e = "secret must be a string or buffer";
    var _0x503174 = "key must be a string or a buffer";
    var _0x5741f3 = typeof _0x30ac6f.createPublicKey === "function";
    if (_0x5741f3) {
      _0x503174 += " or a KeyObject";
      _0xfa698e += "or a KeyObject";
    }
    function _0x43b391(_0x24fe9c) {
      if (_0x4bf174.isBuffer(_0x24fe9c)) {
        return;
      }
      if (typeof _0x24fe9c === "string") {
        return;
      }
      if (!_0x5741f3) {
        throw _0x2d46a6(_0x503174);
      }
      if (typeof _0x24fe9c !== "object") {
        throw _0x2d46a6(_0x503174);
      }
      if (typeof _0x24fe9c.type !== "string") {
        throw _0x2d46a6(_0x503174);
      }
      if (typeof _0x24fe9c.asymmetricKeyType !== "string") {
        throw _0x2d46a6(_0x503174);
      }
      if (typeof _0x24fe9c['export'] !== 'function') {
        throw _0x2d46a6(_0x503174);
      }
    }
    function _0x430860(_0x27e439) {
      if (_0x4bf174.isBuffer(_0x27e439)) {
        return;
      }
      if (typeof _0x27e439 === 'string') {
        return;
      }
      if (typeof _0x27e439 === 'object') {
        return;
      }
      throw _0x2d46a6("key must be a string, a buffer or an object");
    }
    function _0x1241f3(_0x419c90) {
      if (_0x4bf174.isBuffer(_0x419c90)) {
        return;
      }
      if (typeof _0x419c90 === "string") {
        return _0x419c90;
      }
      if (!_0x5741f3) {
        throw _0x2d46a6(_0xfa698e);
      }
      if (typeof _0x419c90 !== "object") {
        throw _0x2d46a6(_0xfa698e);
      }
      if (_0x419c90.type !== "secret") {
        throw _0x2d46a6(_0xfa698e);
      }
      if (typeof _0x419c90["export"] !== "function") {
        throw _0x2d46a6(_0xfa698e);
      }
    }
    function _0xcb39db(_0x43a2a0) {
      return _0x43a2a0.replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
    }
    function _0x46285e(_0x521a91) {
      _0x521a91 = _0x521a91.toString();
      var _0x4d417f = 0x4 - _0x521a91.length % 0x4;
      if (_0x4d417f !== 0x4) {
        for (var _0x54bce1 = 0x0; _0x54bce1 < _0x4d417f; ++_0x54bce1) {
          _0x521a91 += '=';
        }
      }
      return _0x521a91.replace(/\-/g, '+').replace(/_/g, '/');
    }
    function _0x2d46a6(_0x5e0de3) {
      var _0x4f9439 = [].slice.call(arguments, 0x1);
      var _0x55813c = _0x524183.format.bind(_0x524183, _0x5e0de3).apply(null, _0x4f9439);
      return TypeError(_0x55813c);
    }
    function _0x4cecb1(_0x4d0ada) {
      return _0x4bf174.isBuffer(_0x4d0ada) || typeof _0x4d0ada === "string";
    }
    function _0x58b030(_0x1b6fa4) {
      if (!_0x4cecb1(_0x1b6fa4)) {
        _0x1b6fa4 = JSON.stringify(_0x1b6fa4);
      }
      return _0x1b6fa4;
    }
    function _0x71c11b(_0x3e7040) {
      return function (_0x15221a, _0x5d3fd7) {
        _0x1241f3(_0x5d3fd7);
        _0x15221a = _0x58b030(_0x15221a);
        var _0x1cf922 = _0x30ac6f.createHmac("sha" + _0x3e7040, _0x5d3fd7);
        _0x1cf922.update(_0x15221a);
        var _0x4d34e9 = _0x1cf922.digest("base64");
        return _0xcb39db(_0x4d34e9);
      };
    }
    var _0x445283;
    var _0x582ff3 = "timingSafeEqual" in _0x30ac6f ? function (_0x134a2d, _0x3675e6) {
      if (_0x134a2d.byteLength !== _0x3675e6.byteLength) {
        return false;
      }
      return _0x30ac6f.timingSafeEqual(_0x134a2d, _0x3675e6);
    } : function (_0x2352f2, _0x2fd50a) {
      if (!_0x445283) {
        _0x445283 = cS();
      }
      return _0x445283(_0x2352f2, _0x2fd50a);
    };
    function _0xae0ff6(_0x5b02be) {
      return function (_0x48b23c, _0x13f2e1, _0x3f7489) {
        var _0xb8971a = _0x71c11b(_0x5b02be)(_0x48b23c, _0x3f7489);
        return _0x582ff3(_0x4bf174.from(_0x13f2e1), _0x4bf174.from(_0xb8971a));
      };
    }
    function _0x10590c(_0xceea97) {
      return function (_0x233de1, _0x5cedd3) {
        _0x430860(_0x5cedd3);
        _0x233de1 = _0x58b030(_0x233de1);
        var _0x4fd7b2 = _0x30ac6f.createSign('RSA-SHA' + _0xceea97);
        _0x4fd7b2.update(_0x233de1);
        var _0x5a759a = _0x4fd7b2.sign(_0x5cedd3, "base64");
        return _0xcb39db(_0x5a759a);
      };
    }
    function _0x49df91(_0x213a2c) {
      return function (_0x28b5e6, _0x2aea37, _0x5ef251) {
        _0x43b391(_0x5ef251);
        _0x28b5e6 = _0x58b030(_0x28b5e6);
        _0x2aea37 = _0x46285e(_0x2aea37);
        var _0x2fef65 = _0x30ac6f.createVerify('RSA-SHA' + _0x213a2c);
        _0x2fef65.update(_0x28b5e6);
        return _0x2fef65.verify(_0x5ef251, _0x2aea37, 'base64');
      };
    }
    function _0x44109e(_0x33d494) {
      return function (_0x5eca0d, _0x2de419) {
        _0x430860(_0x2de419);
        _0x5eca0d = _0x58b030(_0x5eca0d);
        var _0x1ffe06 = _0x30ac6f.createSign("RSA-SHA" + _0x33d494);
        _0x1ffe06.update(_0x5eca0d);
        var _0x5787e9 = _0x1ffe06.sign({
          'key': _0x2de419,
          'padding': _0x30ac6f.constants.RSA_PKCS1_PSS_PADDING,
          'saltLength': _0x30ac6f.constants.RSA_PSS_SALTLEN_DIGEST
        }, 'base64');
        return _0xcb39db(_0x5787e9);
      };
    }
    function _0x106b1a(_0x4ba452) {
      return function (_0x342aa7, _0x3c319c, _0x3bbb0b) {
        _0x43b391(_0x3bbb0b);
        _0x342aa7 = _0x58b030(_0x342aa7);
        _0x3c319c = _0x46285e(_0x3c319c);
        var _0x316b07 = _0x30ac6f.createVerify("RSA-SHA" + _0x4ba452);
        _0x316b07.update(_0x342aa7);
        return _0x316b07.verify({
          'key': _0x3bbb0b,
          'padding': _0x30ac6f.constants.RSA_PKCS1_PSS_PADDING,
          'saltLength': _0x30ac6f.constants.RSA_PSS_SALTLEN_DIGEST
        }, _0x3c319c, "base64");
      };
    }
    function _0x34ddf3(_0x412eba) {
      var _0x4d5231 = _0x10590c(_0x412eba);
      return function () {
        var _0x42d6ba = _0x4d5231.apply(null, arguments);
        _0x42d6ba = _0x2e625b.derToJose(_0x42d6ba, 'ES' + _0x412eba);
        return _0x42d6ba;
      };
    }
    function _0x26b6fd(_0x5315c6) {
      var _0xe1c227 = _0x49df91(_0x5315c6);
      return function (_0x4d08b0, _0x80700d, _0x53437d) {
        _0x80700d = _0x2e625b.joseToDer(_0x80700d, 'ES' + _0x5315c6).toString("base64");
        var _0x3ea189 = _0xe1c227(_0x4d08b0, _0x80700d, _0x53437d);
        return _0x3ea189;
      };
    }
    function _0x5acb08() {
      return function () {
        return '';
      };
    }
    function _0x389e2e() {
      return function (_0x5c3fdf, _0x3c7449) {
        return _0x3c7449 === '';
      };
    }
    _0x4f34a1.exports = function (_0x432648) {
      var _0x15200e = {
        'hs': _0x71c11b,
        'rs': _0x10590c,
        'ps': _0x44109e,
        'es': _0x34ddf3,
        'none': _0x5acb08
      };
      var _0xfa5e42 = {
        'hs': _0xae0ff6,
        'rs': _0x49df91,
        'ps': _0x106b1a,
        'es': _0x26b6fd,
        'none': _0x389e2e
      };
      var _0x59884d = _0x432648.match(/^(RS|PS|ES|HS)(256|384|512)$|^(none)$/);
      if (!_0x59884d) {
        throw _0x2d46a6("\"%s\" is not a valid algorithm.\n  Supported algorithms are:\n  \"HS256\", \"HS384\", \"HS512\", \"RS256\", \"RS384\", \"RS512\", \"PS256\", \"PS384\", \"PS512\", \"ES256\", \"ES384\", \"ES512\" and \"none\".", _0x432648);
      }
      var _0x4d8060 = (_0x59884d[0x1] || _0x59884d[0x3]).toLowerCase();
      var _0x397b64 = _0x59884d[0x2];
      return {
        'sign': _0x15200e[_0x4d8060](_0x397b64),
        'verify': _0xfa5e42[_0x4d8060](_0x397b64)
      };
    };
  });
  var oS = y((_0x789ca9, _0x265e23) => {
    var _0x2cd927 = e('buffer').Buffer;
    _0x265e23.exports = function (_0x69779f) {
      if (typeof _0x69779f === "string") {
        return _0x69779f;
      }
      if (typeof _0x69779f === "number" || _0x2cd927.isBuffer(_0x69779f)) {
        return _0x69779f.toString();
      }
      return JSON.stringify(_0x69779f);
    };
  });
  var Ua = y((_0x1b6744, _0x244c24) => {
    var _0x8c5795 = Sf().Buffer;
    var _0x5e7fea = bS();
    var _0x39f2fd = mS();
    var _0x2c20d5 = e("stream");
    var _0x181ae7 = oS();
    var _0x5d9775 = e("util");
    function _0x1921b3(_0x5b767c, _0x2f4ac8) {
      return _0x8c5795.from(_0x5b767c, _0x2f4ac8).toString('base64').replace(/=/g, '').replace(/\+/g, '-').replace(/\//g, '_');
    }
    function _0x126c4c(_0x191d87, _0x128561, _0x3438ee) {
      _0x3438ee = _0x3438ee || "utf8";
      var _0x22096c = _0x1921b3(_0x181ae7(_0x191d87), 'binary');
      var _0x3cd54d = _0x1921b3(_0x181ae7(_0x128561), _0x3438ee);
      return _0x5d9775.format("%s.%s", _0x22096c, _0x3cd54d);
    }
    function _0x520614(_0x38d096) {
      var {
        header: _0x16d172,
        payload: _0x43efa5
      } = _0x38d096;
      var _0x30beae = _0x38d096.secret || _0x38d096.privateKey;
      var _0x1abf74 = _0x38d096.encoding;
      var _0xecb80c = _0x39f2fd(_0x16d172.alg);
      var _0x170652 = _0x126c4c(_0x16d172, _0x43efa5, _0x1abf74);
      var _0x5b299f = _0xecb80c.sign(_0x170652, _0x30beae);
      return _0x5d9775.format("%s.%s", _0x170652, _0x5b299f);
    }
    function _0x1e5682(_0x61356b) {
      var _0x36a42d = _0x61356b.secret || _0x61356b.privateKey || _0x61356b.key;
      var _0x562129 = new _0x5e7fea(_0x36a42d);
      this.readable = true;
      this.header = _0x61356b.header;
      this.encoding = _0x61356b.encoding;
      this.secret = this.privateKey = this.key = _0x562129;
      this.payload = new _0x5e7fea(_0x61356b.payload);
      this.secret.once("close", function () {
        if (!this.payload.writable && this.readable) {
          this.sign();
        }
      }.bind(this));
      this.payload.once("close", function () {
        if (!this.secret.writable && this.readable) {
          this.sign();
        }
      }.bind(this));
    }
    _0x5d9775.inherits(_0x1e5682, _0x2c20d5);
    _0x1e5682.prototype.sign = function () {
      try {
        var _0x4f1e98 = _0x520614({
          'header': this.header,
          'payload': this.payload.buffer,
          'secret': this.secret.buffer,
          'encoding': this.encoding
        });
        this.emit("done", _0x4f1e98);
        this.emit("data", _0x4f1e98);
        this.emit("end");
        this.readable = false;
        return _0x4f1e98;
      } catch (_0x55d22a) {
        this.readable = false;
        this.emit("error", _0x55d22a);
        this.emit('close');
      }
    };
    _0x1e5682.sign = _0x520614;
    _0x244c24.exports = _0x1e5682;
  });
  var Ra = y((_0x892a22, _0x4e4bce) => {
    var _0x3f79e6 = Sf().Buffer;
    var _0x2ad86e = bS();
    var _0x29dac0 = mS();
    var _0x326165 = e("stream");
    var _0x3c03fa = oS();
    var _0x573b0a = e('util');
    var _0x192927 = /^[a-zA-Z0-9\-_]+?\.[a-zA-Z0-9\-_]+?\.([a-zA-Z0-9\-_]+)?$/;
    function _0x1fe674(_0x2ab846) {
      return Object.prototype.toString.call(_0x2ab846) === "[object Object]";
    }
    function _0x14530d(_0x4f14a1) {
      if (_0x1fe674(_0x4f14a1)) {
        return _0x4f14a1;
      }
      try {
        return JSON.parse(_0x4f14a1);
      } catch (_0x52afd1) {
        return;
      }
    }
    function _0x1330d3(_0x177399) {
      var _0x1aea9a = _0x177399.split('.', 0x1)[0x0];
      return _0x14530d(_0x3f79e6.from(_0x1aea9a, "base64").toString("binary"));
    }
    function _0x52541(_0x47c91a) {
      return _0x47c91a.split('.', 0x2).join('.');
    }
    function _0x3dfbf6(_0x48c080) {
      return _0x48c080.split('.')[0x2];
    }
    function _0x5ae909(_0x971247, _0xdf43f9) {
      _0xdf43f9 = _0xdf43f9 || "utf8";
      var _0x5af57f = _0x971247.split('.')[0x1];
      return _0x3f79e6.from(_0x5af57f, "base64").toString(_0xdf43f9);
    }
    function _0x1ef25(_0x160631) {
      return _0x192927.test(_0x160631) && !!_0x1330d3(_0x160631);
    }
    function _0x5c875f(_0x39209b, _0x35131d, _0x58c18b) {
      if (!_0x35131d) {
        var _0x5f55af = Error("Missing algorithm parameter for jws.verify");
        _0x5f55af.code = 'MISSING_ALGORITHM';
        throw _0x5f55af;
      }
      _0x39209b = _0x3c03fa(_0x39209b);
      var _0x130d20 = _0x3dfbf6(_0x39209b);
      var _0x34ea91 = _0x52541(_0x39209b);
      var _0x389e6c = _0x29dac0(_0x35131d);
      return _0x389e6c.verify(_0x34ea91, _0x130d20, _0x58c18b);
    }
    function _0x91bdcc(_0x147e3e, _0x17baf3) {
      _0x17baf3 = _0x17baf3 || {};
      _0x147e3e = _0x3c03fa(_0x147e3e);
      if (!_0x1ef25(_0x147e3e)) {
        return null;
      }
      var _0x273e77 = _0x1330d3(_0x147e3e);
      if (!_0x273e77) {
        return null;
      }
      var _0x444621 = _0x5ae909(_0x147e3e);
      if (_0x273e77.typ === "JWT" || _0x17baf3.json) {
        _0x444621 = JSON.parse(_0x444621, _0x17baf3.encoding);
      }
      return {
        'header': _0x273e77,
        'payload': _0x444621,
        'signature': _0x3dfbf6(_0x147e3e)
      };
    }
    function _0x36c81b(_0x2145eb) {
      _0x2145eb = _0x2145eb || {};
      var _0x412b4f = _0x2145eb.secret || _0x2145eb.publicKey || _0x2145eb.key;
      var _0x48490b = new _0x2ad86e(_0x412b4f);
      this.readable = true;
      this.algorithm = _0x2145eb.algorithm;
      this.encoding = _0x2145eb.encoding;
      this.secret = this.publicKey = this.key = _0x48490b;
      this.signature = new _0x2ad86e(_0x2145eb.signature);
      this.secret.once("close", function () {
        if (!this.signature.writable && this.readable) {
          this.verify();
        }
      }.bind(this));
      this.signature.once("close", function () {
        if (!this.secret.writable && this.readable) {
          this.verify();
        }
      }.bind(this));
    }
    _0x573b0a.inherits(_0x36c81b, _0x326165);
    _0x36c81b.prototype.verify = function () {
      try {
        var _0x26c294 = _0x5c875f(this.signature.buffer, this.algorithm, this.key.buffer);
        var _0xda7368 = _0x91bdcc(this.signature.buffer, this.encoding);
        this.emit('done', _0x26c294, _0xda7368);
        this.emit("data", _0x26c294);
        this.emit("end");
        this.readable = false;
        return _0x26c294;
      } catch (_0x32b037) {
        this.readable = false;
        this.emit('error', _0x32b037);
        this.emit("close");
      }
    };
    _0x36c81b.decode = _0x91bdcc;
    _0x36c81b.isValid = _0x1ef25;
    _0x36c81b.verify = _0x5c875f;
    _0x4e4bce.exports = _0x36c81b;
  });
  var aS = y(_0x33c409 => {
    var _0x1fb764 = Ua();
    var _0x40eff8 = Ra();
    var _0x5f8b0e = ["HS256", "HS384", "HS512", "RS256", "RS384", 'RS512', "PS256", "PS384", 'PS512', "ES256", "ES384", 'ES512'];
    _0x33c409.ALGORITHMS = _0x5f8b0e;
    _0x33c409.sign = _0x1fb764.sign;
    _0x33c409.verify = _0x40eff8.verify;
    _0x33c409.decode = _0x40eff8.decode;
    _0x33c409.isValid = _0x40eff8.isValid;
    _0x33c409.createSign = function (_0x5dcaac) {
      return new _0x1fb764(_0x5dcaac);
    };
    _0x33c409.createVerify = function (_0x24f371) {
      return new _0x40eff8(_0x24f371);
    };
  });