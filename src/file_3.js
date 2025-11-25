var jK = y((_0x3ec61b, _0x4ed34b) => {
    _0x4ed34b.exports = _0x2e1f01;
    var _0x46ac19 = EQ();
    ((_0x2e1f01.prototype = Object.create(_0x46ac19.prototype)).constructor = _0x2e1f01).className = 'Type';
    var _0x508d54 = Bf();
    var _0x4d5644 = SY();
    var _0x5df039 = L9();
    var _0x53d826 = CK();
    var _0x1aec5c = $K();
    var _0x433cd3 = uK();
    var _0x6e13b1 = vK();
    var _0x4498a3 = PK();
    var _0x1ffae9 = sO();
    var _0x315c5d = PL();
    var _0xa832f3 = zL();
    var _0x3262dd = AL();
    var _0x4754c0 = IL();
    var _0x87881d = LL();
    function _0x2e1f01(_0x35e57d, _0x5a2d81) {
      _0x46ac19.call(this, _0x35e57d, _0x5a2d81);
      this.fields = {};
      this.oneofs = undefined;
      this.extensions = undefined;
      this.reserved = undefined;
      this.group = undefined;
      this._fieldsById = null;
      this._fieldsArray = null;
      this._oneofsArray = null;
      this._ctor = null;
    }
    Object.defineProperties(_0x2e1f01.prototype, {
      'fieldsById': {
        'get': function () {
          if (this._fieldsById) {
            return this._fieldsById;
          }
          this._fieldsById = {};
          var _0x3d1c3c = Object.keys(this.fields);
          for (var _0x19e17e = 0x0; _0x19e17e < _0x3d1c3c.length; ++_0x19e17e) {
            var _0x29b663 = this.fields[_0x3d1c3c[_0x19e17e]];
            var _0x22f55f = _0x29b663.id;
            if (this._fieldsById[_0x22f55f]) {
              throw Error("duplicate id " + _0x22f55f + " in " + this);
            }
            this._fieldsById[_0x22f55f] = _0x29b663;
          }
          return this._fieldsById;
        }
      },
      'fieldsArray': {
        'get': function () {
          return this._fieldsArray || (this._fieldsArray = _0x1ffae9.toArray(this.fields));
        }
      },
      'oneofsArray': {
        'get': function () {
          return this._oneofsArray || (this._oneofsArray = _0x1ffae9.toArray(this.oneofs));
        }
      },
      'ctor': {
        'get': function () {
          return this._ctor || (this.ctor = _0x2e1f01.generateConstructor(this)());
        },
        'set': function (_0x3be5c8) {
          var _0x7ed2b9 = _0x3be5c8.prototype;
          if (!(_0x7ed2b9 instanceof _0x433cd3)) {
            (_0x3be5c8.prototype = new _0x433cd3()).constructor = _0x3be5c8;
            _0x1ffae9.merge(_0x3be5c8.prototype, _0x7ed2b9);
          }
          _0x3be5c8.$type = _0x3be5c8.prototype.$type = this;
          _0x1ffae9.merge(_0x3be5c8, _0x433cd3, true);
          this._ctor = _0x3be5c8;
          var _0x1d95af = 0x0;
          for (; _0x1d95af < this.fieldsArray.length; ++_0x1d95af) {
            this._fieldsArray[_0x1d95af].resolve();
          }
          var _0x53eac4 = {};
          for (_0x1d95af = 0x0; _0x1d95af < this.oneofsArray.length; ++_0x1d95af) {
            _0x53eac4[this._oneofsArray[_0x1d95af].resolve().name] = {
              'get': _0x1ffae9.oneOfGetter(this._oneofsArray[_0x1d95af].oneof),
              'set': _0x1ffae9.oneOfSetter(this._oneofsArray[_0x1d95af].oneof)
            };
          }
          if (_0x1d95af) {
            Object.defineProperties(_0x3be5c8.prototype, _0x53eac4);
          }
        }
      }
    });
    _0x2e1f01.generateConstructor = function (_0x13d2ea) {
      var _0x104191 = _0x1ffae9.codegen(['p'], _0x13d2ea.name);
      var _0x1daf86 = 0x0;
      for (var _0x5758df; _0x1daf86 < _0x13d2ea.fieldsArray.length; ++_0x1daf86) {
        if ((_0x5758df = _0x13d2ea._fieldsArray[_0x1daf86]).map) {
          _0x104191("this%s={}", _0x1ffae9.safeProp(_0x5758df.name));
        } else {
          if (_0x5758df.repeated) {
            _0x104191("this%s=[]", _0x1ffae9.safeProp(_0x5758df.name));
          }
        }
      }
      return _0x104191("if(p)for(var ks=Object.keys(p),i=0;i<ks.length;++i)if(p[ks[i]]!=null)")("this[ks[i]]=p[ks[i]]");
    };
    function _0x2e80e5(_0x3c299a) {
      _0x3c299a._fieldsById = _0x3c299a._fieldsArray = _0x3c299a._oneofsArray = null;
      delete _0x3c299a.encode;
      delete _0x3c299a.decode;
      delete _0x3c299a.verify;
      return _0x3c299a;
    }
    _0x2e1f01.fromJSON = function (_0x217058, _0x1b6d1c) {
      var _0x44acb3 = new _0x2e1f01(_0x217058, _0x1b6d1c.options);
      _0x44acb3.extensions = _0x1b6d1c.extensions;
      _0x44acb3.reserved = _0x1b6d1c.reserved;
      var _0x4a8d2c = Object.keys(_0x1b6d1c.fields);
      var _0x77d38a = 0x0;
      for (; _0x77d38a < _0x4a8d2c.length; ++_0x77d38a) {
        _0x44acb3.add((typeof _0x1b6d1c.fields[_0x4a8d2c[_0x77d38a]].keyType < 'u' ? _0x53d826.fromJSON : _0x5df039.fromJSON)(_0x4a8d2c[_0x77d38a], _0x1b6d1c.fields[_0x4a8d2c[_0x77d38a]]));
      }
      if (_0x1b6d1c.oneofs) {
        _0x4a8d2c = Object.keys(_0x1b6d1c.oneofs);
        for (_0x77d38a = 0x0; _0x77d38a < _0x4a8d2c.length; ++_0x77d38a) {
          _0x44acb3.add(_0x4d5644.fromJSON(_0x4a8d2c[_0x77d38a], _0x1b6d1c.oneofs[_0x4a8d2c[_0x77d38a]]));
        }
      }
      if (_0x1b6d1c.nested) {
        _0x4a8d2c = Object.keys(_0x1b6d1c.nested);
        for (_0x77d38a = 0x0; _0x77d38a < _0x4a8d2c.length; ++_0x77d38a) {
          var _0x454bd1 = _0x1b6d1c.nested[_0x4a8d2c[_0x77d38a]];
          _0x44acb3.add((_0x454bd1.id !== undefined ? _0x5df039.fromJSON : _0x454bd1.fields !== undefined ? _0x2e1f01.fromJSON : _0x454bd1.values !== undefined ? _0x508d54.fromJSON : _0x454bd1.methods !== undefined ? _0x1aec5c.fromJSON : _0x46ac19.fromJSON)(_0x4a8d2c[_0x77d38a], _0x454bd1));
        }
      }
      if (_0x1b6d1c.extensions && _0x1b6d1c.extensions.length) {
        _0x44acb3.extensions = _0x1b6d1c.extensions;
      }
      if (_0x1b6d1c.reserved && _0x1b6d1c.reserved.length) {
        _0x44acb3.reserved = _0x1b6d1c.reserved;
      }
      if (_0x1b6d1c.group) {
        _0x44acb3.group = true;
      }
      if (_0x1b6d1c.comment) {
        _0x44acb3.comment = _0x1b6d1c.comment;
      }
      if (_0x1b6d1c.edition) {
        _0x44acb3._edition = _0x1b6d1c.edition;
      }
      _0x44acb3._defaultEdition = "proto3";
      return _0x44acb3;
    };
    _0x2e1f01.prototype.toJSON = function (_0x294b6b) {
      var _0x4f6520 = _0x46ac19.prototype.toJSON.call(this, _0x294b6b);
      var _0x3efac0 = _0x294b6b ? Boolean(_0x294b6b.keepComments) : false;
      return _0x1ffae9.toObject(["edition", this._editionToJSON(), "options", _0x4f6520 && _0x4f6520.options || undefined, "oneofs", _0x46ac19.arrayToJSON(this.oneofsArray, _0x294b6b), 'fields', _0x46ac19.arrayToJSON(this.fieldsArray.filter(function (_0xe85d37) {
        return !_0xe85d37.declaringField;
      }), _0x294b6b) || {}, "extensions", this.extensions && this.extensions.length ? this.extensions : undefined, "reserved", this.reserved && this.reserved.length ? this.reserved : undefined, 'group', this.group || undefined, "nested", _0x4f6520 && _0x4f6520.nested || undefined, 'comment', _0x3efac0 ? this.comment : undefined]);
    };
    _0x2e1f01.prototype.resolveAll = function () {
      if (!this._needsRecursiveResolve) {
        return this;
      }
      _0x46ac19.prototype.resolveAll.call(this);
      var _0x1b3010 = this.oneofsArray;
      _0x282f08 = 0x0;
      while (_0x282f08 < _0x1b3010.length) {
        _0x1b3010[_0x282f08++].resolve();
      }
      var _0xfc5bba = this.fieldsArray;
      var _0x282f08 = 0x0;
      while (_0x282f08 < _0xfc5bba.length) {
        _0xfc5bba[_0x282f08++].resolve();
      }
      return this;
    };
    _0x2e1f01.prototype._resolveFeaturesRecursive = function (_0x3a960a) {
      if (!this._needsRecursiveFeatureResolution) {
        return this;
      }
      _0x3a960a = this._edition || _0x3a960a;
      _0x46ac19.prototype._resolveFeaturesRecursive.call(this, _0x3a960a);
      this.oneofsArray.forEach(_0x53be1f => {
        _0x53be1f._resolveFeatures(_0x3a960a);
      });
      this.fieldsArray.forEach(_0x503a57 => {
        _0x503a57._resolveFeatures(_0x3a960a);
      });
      return this;
    };
    _0x2e1f01.prototype.get = function (_0x4126c5) {
      return this.fields[_0x4126c5] || this.oneofs && this.oneofs[_0x4126c5] || this.nested && this.nested[_0x4126c5] || null;
    };
    _0x2e1f01.prototype.add = function (_0x3c96e4) {
      if (this.get(_0x3c96e4.name)) {
        throw Error("duplicate name '" + _0x3c96e4.name + "' in " + this);
      }
      if (_0x3c96e4 instanceof _0x5df039 && _0x3c96e4.extend === undefined) {
        if (this._fieldsById ? this._fieldsById[_0x3c96e4.id] : this.fieldsById[_0x3c96e4.id]) {
          throw Error("duplicate id " + _0x3c96e4.id + " in " + this);
        }
        if (this.isReservedId(_0x3c96e4.id)) {
          throw Error("id " + _0x3c96e4.id + " is reserved in " + this);
        }
        if (this.isReservedName(_0x3c96e4.name)) {
          throw Error("name '" + _0x3c96e4.name + "' is reserved in " + this);
        }
        if (_0x3c96e4.parent) {
          _0x3c96e4.parent.remove(_0x3c96e4);
        }
        this.fields[_0x3c96e4.name] = _0x3c96e4;
        _0x3c96e4.message = this;
        _0x3c96e4.onAdd(this);
        return _0x2e80e5(this);
      }
      if (_0x3c96e4 instanceof _0x4d5644) {
        if (!this.oneofs) {
          this.oneofs = {};
        }
        this.oneofs[_0x3c96e4.name] = _0x3c96e4;
        _0x3c96e4.onAdd(this);
        return _0x2e80e5(this);
      }
      return _0x46ac19.prototype.add.call(this, _0x3c96e4);
    };
    _0x2e1f01.prototype.remove = function (_0x76ebef) {
      if (_0x76ebef instanceof _0x5df039 && _0x76ebef.extend === undefined) {
        if (!this.fields || this.fields[_0x76ebef.name] !== _0x76ebef) {
          throw Error(_0x76ebef + " is not a member of " + this);
        }
        delete this.fields[_0x76ebef.name];
        _0x76ebef.parent = null;
        _0x76ebef.onRemove(this);
        return _0x2e80e5(this);
      }
      if (_0x76ebef instanceof _0x4d5644) {
        if (!this.oneofs || this.oneofs[_0x76ebef.name] !== _0x76ebef) {
          throw Error(_0x76ebef + " is not a member of " + this);
        }
        delete this.oneofs[_0x76ebef.name];
        _0x76ebef.parent = null;
        _0x76ebef.onRemove(this);
        return _0x2e80e5(this);
      }
      return _0x46ac19.prototype.remove.call(this, _0x76ebef);
    };
    _0x2e1f01.prototype.isReservedId = function (_0x2e2106) {
      return _0x46ac19.isReservedId(this.reserved, _0x2e2106);
    };
    _0x2e1f01.prototype.isReservedName = function (_0x3f9049) {
      return _0x46ac19.isReservedName(this.reserved, _0x3f9049);
    };
    _0x2e1f01.prototype.create = function (_0x4b4a1f) {
      return new this.ctor(_0x4b4a1f);
    };
    _0x2e1f01.prototype.setup = function () {
      var _0x35eb8b = this.fullName;
      var _0x36ddd5 = [];
      for (var _0x67752a = 0x0; _0x67752a < this.fieldsArray.length; ++_0x67752a) {
        _0x36ddd5.push(this._fieldsArray[_0x67752a].resolve().resolvedType);
      }
      this.encode = _0x315c5d(this)({
        'Writer': _0x4498a3,
        'types': _0x36ddd5,
        'util': _0x1ffae9
      });
      this.decode = _0xa832f3(this)({
        'Reader': _0x6e13b1,
        'types': _0x36ddd5,
        'util': _0x1ffae9
      });
      this.verify = _0x3262dd(this)({
        'types': _0x36ddd5,
        'util': _0x1ffae9
      });
      this.fromObject = _0x4754c0.fromObject(this)({
        'types': _0x36ddd5,
        'util': _0x1ffae9
      });
      this.toObject = _0x4754c0.toObject(this)({
        'types': _0x36ddd5,
        'util': _0x1ffae9
      });
      var _0x2cb5bc = _0x87881d[_0x35eb8b];
      if (_0x2cb5bc) {
        var _0x1334dc = Object.create(this);
        _0x1334dc.fromObject = this.fromObject;
        this.fromObject = _0x2cb5bc.fromObject.bind(_0x1334dc);
        _0x1334dc.toObject = this.toObject;
        this.toObject = _0x2cb5bc.toObject.bind(_0x1334dc);
      }
      return this;
    };
    _0x2e1f01.prototype.encode = function (_0x2ab07d, _0x2bcd81) {
      return this.setup().encode(_0x2ab07d, _0x2bcd81);
    };
    _0x2e1f01.prototype.encodeDelimited = function (_0x3fb00c, _0x48fde4) {
      return this.encode(_0x3fb00c, _0x48fde4 && _0x48fde4.len ? _0x48fde4.fork() : _0x48fde4).ldelim();
    };
    _0x2e1f01.prototype.decode = function (_0x3110fb, _0x3e0481) {
      return this.setup().decode(_0x3110fb, _0x3e0481);
    };
    _0x2e1f01.prototype.decodeDelimited = function (_0x14888e) {
      if (!(_0x14888e instanceof _0x6e13b1)) {
        _0x14888e = _0x6e13b1.create(_0x14888e);
      }
      return this.decode(_0x14888e, _0x14888e.uint32());
    };
    _0x2e1f01.prototype.verify = function (_0x2a2885) {
      return this.setup().verify(_0x2a2885);
    };
    _0x2e1f01.prototype.fromObject = function (_0xa44aa5) {
      return this.setup().fromObject(_0xa44aa5);
    };
    _0x2e1f01.prototype.toObject = function (_0x5b2dd0, _0x3b459c) {
      return this.setup().toObject(_0x5b2dd0, _0x3b459c);
    };
    _0x2e1f01.d = function (_0x3a6100) {
      return function (_0x489ff1) {
        _0x1ffae9.decorateType(_0x489ff1, _0x3a6100);
      };
    };
  });
  var dK = y((_0x235616, _0x5e1465) => {
    _0x5e1465.exports = _0x3bf707;
    var _0x422681 = EQ();
    ((_0x3bf707.prototype = Object.create(_0x422681.prototype)).constructor = _0x3bf707).className = "Root";
    var _0x476454 = L9();
    var _0x282e90 = Bf();
    var _0x27298b = SY();
    var _0x8b6f28 = sO();
    var _0x13cd66;
    var _0x51b2d4;
    var _0x1d513f;
    function _0x3bf707(_0x545e01) {
      _0x422681.call(this, '', _0x545e01);
      this.deferred = [];
      this.files = [];
      this._edition = "proto2";
      this._fullyQualifiedObjects = {};
    }
    _0x3bf707.fromJSON = function (_0x54adbe, _0x1714bb) {
      if (!_0x1714bb) {
        _0x1714bb = new _0x3bf707();
      }
      if (_0x54adbe.options) {
        _0x1714bb.setOptions(_0x54adbe.options);
      }
      return _0x1714bb.addJSON(_0x54adbe.nested).resolveAll();
    };
    _0x3bf707.prototype.resolvePath = _0x8b6f28.path.resolve;
    _0x3bf707.prototype.fetch = _0x8b6f28.fetch;
    function _0x177394() {}
    _0x3bf707.prototype.load = function _0x50275c(_0x272834, _0x52d456, _0x4b3386) {
      if (typeof _0x52d456 === "function") {
        _0x4b3386 = _0x52d456;
        _0x52d456 = undefined;
      }
      var _0x13fa93 = this;
      if (!_0x4b3386) {
        return _0x8b6f28.asPromise(_0x50275c, _0x13fa93, _0x272834, _0x52d456);
      }
      var _0x5c4f6f = _0x4b3386 === _0x177394;
      function _0x32d645(_0x155984, _0x52f2eb) {
        if (!_0x4b3386) {
          return;
        }
        if (_0x5c4f6f) {
          throw _0x155984;
        }
        if (_0x52f2eb) {
          _0x52f2eb.resolveAll();
        }
        var _0x23dcd2 = _0x4b3386;
        _0x4b3386 = null;
        _0x23dcd2(_0x155984, _0x52f2eb);
      }
      function _0x4e88c0(_0x29c0b6) {
        var _0x4705b0 = _0x29c0b6.lastIndexOf("google/protobuf/");
        if (_0x4705b0 > -0x1) {
          var _0x1800dc = _0x29c0b6.substring(_0x4705b0);
          if (_0x1800dc in _0x1d513f) {
            return _0x1800dc;
          }
        }
        return null;
      }
      function _0x1a47b4(_0x4c9d32, _0x439435) {
        try {
          if (_0x8b6f28.isString(_0x439435) && _0x439435.charAt(0x0) === '{') {
            _0x439435 = JSON.parse(_0x439435);
          }
          if (!_0x8b6f28.isString(_0x439435)) {
            _0x13fa93.setOptions(_0x439435.options).addJSON(_0x439435.nested);
          } else {
            _0x51b2d4.filename = _0x4c9d32;
            var _0x1310de = _0x51b2d4(_0x439435, _0x13fa93, _0x52d456);
            var _0x333fe0;
            var _0x4f6a63 = 0x0;
            if (_0x1310de.imports) {
              for (; _0x4f6a63 < _0x1310de.imports.length; ++_0x4f6a63) {
                if (_0x333fe0 = _0x4e88c0(_0x1310de.imports[_0x4f6a63]) || _0x13fa93.resolvePath(_0x4c9d32, _0x1310de.imports[_0x4f6a63])) {
                  _0x3444c8(_0x333fe0);
                }
              }
            }
            if (_0x1310de.weakImports) {
              for (_0x4f6a63 = 0x0; _0x4f6a63 < _0x1310de.weakImports.length; ++_0x4f6a63) {
                if (_0x333fe0 = _0x4e88c0(_0x1310de.weakImports[_0x4f6a63]) || _0x13fa93.resolvePath(_0x4c9d32, _0x1310de.weakImports[_0x4f6a63])) {
                  _0x3444c8(_0x333fe0, true);
                }
              }
            }
          }
        } catch (_0x3be089) {
          _0x32d645(_0x3be089);
        }
        if (!_0x5c4f6f && !_0x47d516) {
          _0x32d645(null, _0x13fa93);
        }
      }
      function _0x3444c8(_0x4d183a, _0x4e9379) {
        _0x4d183a = _0x4e88c0(_0x4d183a) || _0x4d183a;
        if (_0x13fa93.files.indexOf(_0x4d183a) > -0x1) {
          return;
        }
        _0x13fa93.files.push(_0x4d183a);
        if (_0x4d183a in _0x1d513f) {
          if (_0x5c4f6f) {
            _0x1a47b4(_0x4d183a, _0x1d513f[_0x4d183a]);
          } else {
            ++_0x47d516;
            setTimeout(function () {
              --_0x47d516;
              _0x1a47b4(_0x4d183a, _0x1d513f[_0x4d183a]);
            });
          }
          return;
        }
        if (_0x5c4f6f) {
          var _0x1d9815;
          try {
            _0x1d9815 = _0x8b6f28.fs.readFileSync(_0x4d183a).toString("utf8");
          } catch (_0x270593) {
            if (!_0x4e9379) {
              _0x32d645(_0x270593);
            }
            return;
          }
          _0x1a47b4(_0x4d183a, _0x1d9815);
        } else {
          ++_0x47d516;
          _0x13fa93.fetch(_0x4d183a, function (_0x744257, _0x16c1f0) {
            --_0x47d516;
            if (!_0x4b3386) {
              return;
            }
            if (_0x744257) {
              if (!_0x4e9379) {
                _0x32d645(_0x744257);
              } else {
                if (!_0x47d516) {
                  _0x32d645(null, _0x13fa93);
                }
              }
              return;
            }
            _0x1a47b4(_0x4d183a, _0x16c1f0);
          });
        }
      }
      var _0x47d516 = 0x0;
      if (_0x8b6f28.isString(_0x272834)) {
        _0x272834 = [_0x272834];
      }
      var _0x2e6533 = 0x0;
      for (var _0x3526a7; _0x2e6533 < _0x272834.length; ++_0x2e6533) {
        if (_0x3526a7 = _0x13fa93.resolvePath('', _0x272834[_0x2e6533])) {
          _0x3444c8(_0x3526a7);
        }
      }
      if (_0x5c4f6f) {
        _0x13fa93.resolveAll();
        return _0x13fa93;
      }
      if (!_0x47d516) {
        _0x32d645(null, _0x13fa93);
      }
      return _0x13fa93;
    };
    _0x3bf707.prototype.loadSync = function (_0x2d37c2, _0xe38f0a) {
      if (!_0x8b6f28.isNode) {
        throw Error("not supported");
      }
      return this.load(_0x2d37c2, _0xe38f0a, _0x177394);
    };
    _0x3bf707.prototype.resolveAll = function () {
      if (!this._needsRecursiveResolve) {
        return this;
      }
      if (this.deferred.length) {
        throw Error("unresolvable extensions: " + this.deferred.map(function (_0x26ef5d) {
          return "'extend " + _0x26ef5d.extend + "' in " + _0x26ef5d.parent.fullName;
        }).join(", "));
      }
      return _0x422681.prototype.resolveAll.call(this);
    };
    var _0x3a69d9 = /^[A-Z]/;
    function _0x3491fb(_0x34b3ea, _0x2f43d2) {
      var _0x5be063 = _0x2f43d2.parent.lookup(_0x2f43d2.extend);
      if (_0x5be063) {
        var _0x407145 = new _0x476454(_0x2f43d2.fullName, _0x2f43d2.id, _0x2f43d2.type, _0x2f43d2.rule, undefined, _0x2f43d2.options);
        if (_0x5be063.get(_0x407145.name)) {
          return true;
        }
        _0x407145.declaringField = _0x2f43d2;
        _0x2f43d2.extensionField = _0x407145;
        _0x5be063.add(_0x407145);
        return true;
      }
      return false;
    }
    _0x3bf707.prototype._handleAdd = function (_0x22acda) {
      if (_0x22acda instanceof _0x476454) {
        if (_0x22acda.extend !== undefined && !_0x22acda.extensionField) {
          if (!_0x3491fb(this, _0x22acda)) {
            this.deferred.push(_0x22acda);
          }
        }
      } else {
        if (_0x22acda instanceof _0x282e90) {
          if (_0x3a69d9.test(_0x22acda.name)) {
            _0x22acda.parent[_0x22acda.name] = _0x22acda.values;
          }
        } else {
          if (!(_0x22acda instanceof _0x27298b)) {
            if (_0x22acda instanceof _0x13cd66) {
              for (var _0x528837 = 0x0; _0x528837 < this.deferred.length;) {
                if (_0x3491fb(this, this.deferred[_0x528837])) {
                  this.deferred.splice(_0x528837, 0x1);
                } else {
                  ++_0x528837;
                }
              }
            }
            for (var _0x331673 = 0x0; _0x331673 < _0x22acda.nestedArray.length; ++_0x331673) {
              this._handleAdd(_0x22acda._nestedArray[_0x331673]);
            }
            if (_0x3a69d9.test(_0x22acda.name)) {
              _0x22acda.parent[_0x22acda.name] = _0x22acda;
            }
          }
        }
      }
      if (_0x22acda instanceof _0x13cd66 || _0x22acda instanceof _0x282e90 || _0x22acda instanceof _0x476454) {
        this._fullyQualifiedObjects[_0x22acda.fullName] = _0x22acda;
      }
    };
    _0x3bf707.prototype._handleRemove = function (_0xe80647) {
      if (_0xe80647 instanceof _0x476454) {
        if (_0xe80647.extend !== undefined) {
          if (_0xe80647.extensionField) {
            _0xe80647.extensionField.parent.remove(_0xe80647.extensionField);
            _0xe80647.extensionField = null;
          } else {
            var _0xf96622 = this.deferred.indexOf(_0xe80647);
            if (_0xf96622 > -0x1) {
              this.deferred.splice(_0xf96622, 0x1);
            }
          }
        }
      } else {
        if (_0xe80647 instanceof _0x282e90) {
          if (_0x3a69d9.test(_0xe80647.name)) {
            delete _0xe80647.parent[_0xe80647.name];
          }
        } else {
          if (_0xe80647 instanceof _0x422681) {
            for (var _0x243251 = 0x0; _0x243251 < _0xe80647.nestedArray.length; ++_0x243251) {
              this._handleRemove(_0xe80647._nestedArray[_0x243251]);
            }
            if (_0x3a69d9.test(_0xe80647.name)) {
              delete _0xe80647.parent[_0xe80647.name];
            }
          }
        }
      }
      delete this._fullyQualifiedObjects[_0xe80647.fullName];
    };
    _0x3bf707._configure = function (_0xcc49cf, _0x52c0e5, _0x46fbc1) {
      _0x13cd66 = _0xcc49cf;
      _0x51b2d4 = _0x52c0e5;
      _0x1d513f = _0x46fbc1;
    };
  });
  var sO = y((_0x16c470, _0x1b9a11) => {
    var _0x47a911 = _0x1b9a11.exports = rf();
    var _0x352112 = XL();
    var _0x367138;
    var _0x3696ec;
    _0x47a911.codegen = Fd();
    _0x47a911.fetch = Bd();
    _0x47a911.path = Ld();
    _0x47a911.fs = _0x47a911.inquire('fs');
    _0x47a911.toArray = function (_0x48d505) {
      if (_0x48d505) {
        var _0x42ac71 = Object.keys(_0x48d505);
        var _0x2bb7b4 = Array(_0x42ac71.length);
        var _0x2bc7a2 = 0x0;
        while (_0x2bc7a2 < _0x42ac71.length) {
          _0x2bb7b4[_0x2bc7a2] = _0x48d505[_0x42ac71[_0x2bc7a2++]];
        }
        return _0x2bb7b4;
      }
      return [];
    };
    _0x47a911.toObject = function (_0x48d137) {
      var _0x2f9897 = {};
      var _0x47b68d = 0x0;
      while (_0x47b68d < _0x48d137.length) {
        var _0x49dbe9 = _0x48d137[_0x47b68d++];
        var _0x3243a = _0x48d137[_0x47b68d++];
        if (_0x3243a !== undefined) {
          _0x2f9897[_0x49dbe9] = _0x3243a;
        }
      }
      return _0x2f9897;
    };
    var _0x324888 = /\\/g;
    var _0x398114 = /"/g;
    _0x47a911.isReserved = function (_0x512b37) {
      return /^(?:do|if|in|for|let|new|try|var|case|else|enum|eval|false|null|this|true|void|with|break|catch|class|const|super|throw|while|yield|delete|export|import|public|return|static|switch|typeof|default|extends|finally|package|private|continue|debugger|function|arguments|interface|protected|implements|instanceof)$/.test(_0x512b37);
    };
    _0x47a911.safeProp = function (_0x45aba3) {
      if (!/^[$\w_]+$/.test(_0x45aba3) || _0x47a911.isReserved(_0x45aba3)) {
        return "[\"" + _0x45aba3.replace(_0x324888, "\\\\").replace(_0x398114, "\\\"") + "\"]";
      }
      return '.' + _0x45aba3;
    };
    _0x47a911.ucFirst = function (_0xe4500d) {
      return _0xe4500d.charAt(0x0).toUpperCase() + _0xe4500d.substring(0x1);
    };
    var _0x43f27b = /_([a-z])/g;
    _0x47a911.camelCase = function (_0x88f953) {
      return _0x88f953.substring(0x0, 0x1) + _0x88f953.substring(0x1).replace(_0x43f27b, function (_0x185f66, _0xc5124e) {
        return _0xc5124e.toUpperCase();
      });
    };
    _0x47a911.compareFieldsById = function (_0x4ef619, _0x482452) {
      return _0x4ef619.id - _0x482452.id;
    };
    _0x47a911.decorateType = function (_0x4037db, _0x58ffa3) {
      if (_0x4037db.$type) {
        if (_0x58ffa3 && _0x4037db.$type.name !== _0x58ffa3) {
          _0x47a911.decorateRoot.remove(_0x4037db.$type);
          _0x4037db.$type.name = _0x58ffa3;
          _0x47a911.decorateRoot.add(_0x4037db.$type);
        }
        return _0x4037db.$type;
      }
      if (!_0x367138) {
        _0x367138 = jK();
      }
      var _0xfd1e4f = new _0x367138(_0x58ffa3 || _0x4037db.name);
      _0x47a911.decorateRoot.add(_0xfd1e4f);
      _0xfd1e4f.ctor = _0x4037db;
      Object.defineProperty(_0x4037db, '$type', {
        'value': _0xfd1e4f,
        'enumerable': false
      });
      Object.defineProperty(_0x4037db.prototype, "$type", {
        'value': _0xfd1e4f,
        'enumerable': false
      });
      return _0xfd1e4f;
    };
    var _0x1f6303 = 0x0;
    _0x47a911.decorateEnum = function (_0x3cbdcd) {
      if (_0x3cbdcd.$type) {
        return _0x3cbdcd.$type;
      }
      if (!_0x3696ec) {
        _0x3696ec = Bf();
      }
      var _0x2a801e = new _0x3696ec("Enum" + _0x1f6303++, _0x3cbdcd);
      _0x47a911.decorateRoot.add(_0x2a801e);
      Object.defineProperty(_0x3cbdcd, "$type", {
        'value': _0x2a801e,
        'enumerable': false
      });
      return _0x2a801e;
    };
    _0x47a911.setProperty = function (_0x3485f1, _0x460ef4, _0xcda1a1, _0x26fc8b) {
      function _0x44a862(_0x2e597a, _0x1da81d, _0x340d94) {
        var _0x1b01bf = _0x1da81d.shift();
        if (_0x1b01bf === "__proto__" || _0x1b01bf === 'prototype') {
          return _0x2e597a;
        }
        if (_0x1da81d.length > 0x0) {
          _0x2e597a[_0x1b01bf] = _0x44a862(_0x2e597a[_0x1b01bf] || {}, _0x1da81d, _0x340d94);
        } else {
          var _0x4e941c = _0x2e597a[_0x1b01bf];
          if (_0x4e941c && _0x26fc8b) {
            return _0x2e597a;
          }
          if (_0x4e941c) {
            _0x340d94 = [].concat(_0x4e941c).concat(_0x340d94);
          }
          _0x2e597a[_0x1b01bf] = _0x340d94;
        }
        return _0x2e597a;
      }
      if (typeof _0x3485f1 !== 'object') {
        throw TypeError("dst must be an object");
      }
      if (!_0x460ef4) {
        throw TypeError("path must be specified");
      }
      _0x460ef4 = _0x460ef4.split('.');
      return _0x44a862(_0x3485f1, _0x460ef4, _0xcda1a1);
    };
    Object.defineProperty(_0x47a911, "decorateRoot", {
      'get': function () {
        return _0x352112.decorated || (_0x352112.decorated = new (dK())());
      }
    });
  });
  var UY = y(_0x439a60 => {
    var _0x363cf1 = sO();
    var _0x34b7c6 = ["double", "float", "int32", "uint32", "sint32", "fixed32", 'sfixed32', "int64", 'uint64', "sint64", "fixed64", "sfixed64", 'bool', "string", 'bytes'];
    function _0x4fdbb0(_0x3010bf, _0x190ec6) {
      var _0x21ea00 = 0x0;
      var _0x4f9142 = {};
      _0x190ec6 |= 0x0;
      while (_0x21ea00 < _0x3010bf.length) {
        _0x4f9142[_0x34b7c6[_0x21ea00 + _0x190ec6]] = _0x3010bf[_0x21ea00++];
      }
      return _0x4f9142;
    }
    _0x439a60.basic = _0x4fdbb0([0x1, 0x5, 0x0, 0x0, 0x0, 0x5, 0x5, 0x0, 0x0, 0x0, 0x1, 0x1, 0x0, 0x2, 0x2]);
    _0x439a60.defaults = _0x4fdbb0([0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, 0x0, false, '', _0x363cf1.emptyArray, null]);
    _0x439a60.long = _0x4fdbb0([0x0, 0x0, 0x0, 0x1, 0x1], 0x7);
    _0x439a60.mapKey = _0x4fdbb0([0x0, 0x0, 0x0, 0x5, 0x5, 0x0, 0x0, 0x0, 0x1, 0x1, 0x0, 0x2], 0x2);
    _0x439a60.packed = _0x4fdbb0([0x1, 0x5, 0x0, 0x0, 0x0, 0x5, 0x5, 0x0, 0x0, 0x0, 0x1, 0x1, 0x0]);
  });
  var L9 = y((_0x38e674, _0x433a6f) => {
    _0x433a6f.exports = _0x464086;
    var _0x308074 = M9();
    ((_0x464086.prototype = Object.create(_0x308074.prototype)).constructor = _0x464086).className = 'Field';
    var _0x57f0ad = Bf();
    var _0x3d41a6 = UY();
    var _0x4dfa92 = sO();
    var _0x2a9059;
    var _0x59da56 = /^required|optional|repeated$/;
    _0x464086.fromJSON = function (_0x34bb58, _0x242202) {
      var _0x281a53 = new _0x464086(_0x34bb58, _0x242202.id, _0x242202.type, _0x242202.rule, _0x242202.extend, _0x242202.options, _0x242202.comment);
      if (_0x242202.edition) {
        _0x281a53._edition = _0x242202.edition;
      }
      _0x281a53._defaultEdition = "proto3";
      return _0x281a53;
    };
    function _0x464086(_0x3d6ae2, _0x292cf4, _0x4b9a2f, _0x5e7471, _0x440d1a, _0x49e265, _0x5bf614) {
      if (_0x4dfa92.isObject(_0x5e7471)) {
        _0x5bf614 = _0x440d1a;
        _0x49e265 = _0x5e7471;
        _0x5e7471 = _0x440d1a = undefined;
      } else {
        if (_0x4dfa92.isObject(_0x440d1a)) {
          _0x5bf614 = _0x49e265;
          _0x49e265 = _0x440d1a;
          _0x440d1a = undefined;
        }
      }
      _0x308074.call(this, _0x3d6ae2, _0x49e265);
      if (!_0x4dfa92.isInteger(_0x292cf4) || _0x292cf4 < 0x0) {
        throw TypeError("id must be a non-negative integer");
      }
      if (!_0x4dfa92.isString(_0x4b9a2f)) {
        throw TypeError("type must be a string");
      }
      if (_0x5e7471 !== undefined && !_0x59da56.test(_0x5e7471 = _0x5e7471.toString().toLowerCase())) {
        throw TypeError("rule must be a string rule");
      }
      if (_0x440d1a !== undefined && !_0x4dfa92.isString(_0x440d1a)) {
        throw TypeError("extend must be a string");
      }
      if (_0x5e7471 === 'proto3_optional') {
        _0x5e7471 = "optional";
      }
      this.rule = _0x5e7471 && _0x5e7471 !== "optional" ? _0x5e7471 : undefined;
      this.type = _0x4b9a2f;
      this.id = _0x292cf4;
      this.extend = _0x440d1a || undefined;
      this.repeated = _0x5e7471 === "repeated";
      this.map = false;
      this.message = null;
      this.partOf = null;
      this.typeDefault = null;
      this.defaultValue = null;
      this.long = _0x4dfa92.Long ? _0x3d41a6.long[_0x4b9a2f] !== undefined : false;
      this.bytes = _0x4b9a2f === "bytes";
      this.resolvedType = null;
      this.extensionField = null;
      this.declaringField = null;
      this.comment = _0x5bf614;
    }
    Object.defineProperty(_0x464086.prototype, "required", {
      'get': function () {
        return this._features.field_presence === 'LEGACY_REQUIRED';
      }
    });
    Object.defineProperty(_0x464086.prototype, "optional", {
      'get': function () {
        return !this.required;
      }
    });
    Object.defineProperty(_0x464086.prototype, "delimited", {
      'get': function () {
        return this.resolvedType instanceof _0x2a9059 && this._features.message_encoding === "DELIMITED";
      }
    });
    Object.defineProperty(_0x464086.prototype, 'packed', {
      'get': function () {
        return this._features.repeated_field_encoding === "PACKED";
      }
    });
    Object.defineProperty(_0x464086.prototype, "hasPresence", {
      'get': function () {
        if (this.repeated || this.map) {
          return false;
        }
        return this.partOf || this.declaringField || this.extensionField || this._features.field_presence !== 'IMPLICIT';
      }
    });
    _0x464086.prototype.setOption = function (_0x6b535e, _0x325091, _0x27bf85) {
      return _0x308074.prototype.setOption.call(this, _0x6b535e, _0x325091, _0x27bf85);
    };
    _0x464086.prototype.toJSON = function (_0x115474) {
      var _0x414588 = _0x115474 ? Boolean(_0x115474.keepComments) : false;
      return _0x4dfa92.toObject(["edition", this._editionToJSON(), 'rule', this.rule !== "optional" && this.rule || undefined, "type", this.type, 'id', this.id, "extend", this.extend, 'options', this.options, "comment", _0x414588 ? this.comment : undefined]);
    };
    _0x464086.prototype.resolve = function () {
      if (this.resolved) {
        return this;
      }
      if ((this.typeDefault = _0x3d41a6.defaults[this.type]) === undefined) {
        this.resolvedType = (this.declaringField ? this.declaringField.parent : this.parent).lookupTypeOrEnum(this.type);
        if (this.resolvedType instanceof _0x2a9059) {
          this.typeDefault = null;
        } else {
          this.typeDefault = this.resolvedType.values[Object.keys(this.resolvedType.values)[0x0]];
        }
      } else {
        if (this.options && this.options.proto3_optional) {
          this.typeDefault = null;
        }
      }
      if (this.options && this.options['default'] != null) {
        this.typeDefault = this.options["default"];
        if (this.resolvedType instanceof _0x57f0ad && typeof this.typeDefault === "string") {
          this.typeDefault = this.resolvedType.values[this.typeDefault];
        }
      }
      if (this.options) {
        if (this.options.packed !== undefined && this.resolvedType && !(this.resolvedType instanceof _0x57f0ad)) {
          delete this.options.packed;
        }
        if (!Object.keys(this.options).length) {
          this.options = undefined;
        }
      }
      if (this.long) {
        this.typeDefault = _0x4dfa92.Long.fromNumber(this.typeDefault, this.type.charAt(0x0) === 'u');
        if (Object.freeze) {
          Object.freeze(this.typeDefault);
        }
      } else {
        if (this.bytes && typeof this.typeDefault === "string") {
          var _0xb0006c;
          if (_0x4dfa92.base64.test(this.typeDefault)) {
            _0x4dfa92.base64.decode(this.typeDefault, _0xb0006c = _0x4dfa92.newBuffer(_0x4dfa92.base64.length(this.typeDefault)), 0x0);
          } else {
            _0x4dfa92.utf8.write(this.typeDefault, _0xb0006c = _0x4dfa92.newBuffer(_0x4dfa92.utf8.length(this.typeDefault)), 0x0);
          }
          this.typeDefault = _0xb0006c;
        }
      }
      if (this.map) {
        this.defaultValue = _0x4dfa92.emptyObject;
      } else {
        if (this.repeated) {
          this.defaultValue = _0x4dfa92.emptyArray;
        } else {
          this.defaultValue = this.typeDefault;
        }
      }
      if (this.parent instanceof _0x2a9059) {
        this.parent.ctor.prototype[this.name] = this.defaultValue;
      }
      return _0x308074.prototype.resolve.call(this);
    };
    _0x464086.prototype._inferLegacyProtoFeatures = function (_0x438148) {
      if (_0x438148 !== "proto2" && _0x438148 !== 'proto3') {
        return {};
      }
      var _0x421fa4 = {};
      if (this.rule === 'required') {
        _0x421fa4.field_presence = "LEGACY_REQUIRED";
      }
      if (this.parent && _0x3d41a6.defaults[this.type] === undefined) {
        var _0x22beab = this.parent.get(this.type.split('.').pop());
        if (_0x22beab && _0x22beab instanceof _0x2a9059 && _0x22beab.group) {
          _0x421fa4.message_encoding = "DELIMITED";
        }
      }
      if (this.getOption('packed') === true) {
        _0x421fa4.repeated_field_encoding = "PACKED";
      } else {
        if (this.getOption("packed") === false) {
          _0x421fa4.repeated_field_encoding = "EXPANDED";
        }
      }
      return _0x421fa4;
    };
    _0x464086.prototype._resolveFeatures = function (_0x43a8b4) {
      return _0x308074.prototype._resolveFeatures.call(this, this._edition || _0x43a8b4);
    };
    _0x464086.d = function (_0x29253d, _0x7e175b, _0x3ac7fc, _0x3851e5) {
      if (typeof _0x7e175b === "function") {
        _0x7e175b = _0x4dfa92.decorateType(_0x7e175b).name;
      } else {
        if (_0x7e175b && typeof _0x7e175b === "object") {
          _0x7e175b = _0x4dfa92.decorateEnum(_0x7e175b).name;
        }
      }
      return function (_0x13c694, _0x3aa027) {
        _0x4dfa92.decorateType(_0x13c694.constructor).add(new _0x464086(_0x3aa027, _0x29253d, _0x7e175b, _0x3ac7fc, {
          'default': _0x3851e5
        }));
      };
    };
    _0x464086._configure = function (_0x114c1e) {
      _0x2a9059 = _0x114c1e;
    };
  });
  var SY = y((_0x17e1ae, _0x62ac2f) => {
    _0x62ac2f.exports = _0x57875b;
    var _0x26a76a = M9();
    ((_0x57875b.prototype = Object.create(_0x26a76a.prototype)).constructor = _0x57875b).className = "OneOf";
    var _0x2858ed = L9();
    var _0x2b11a4 = sO();
    function _0x57875b(_0x2ffc9e, _0x91e1d9, _0x5cfb19, _0x3fe259) {
      if (!Array.isArray(_0x91e1d9)) {
        _0x5cfb19 = _0x91e1d9;
        _0x91e1d9 = undefined;
      }
      _0x26a76a.call(this, _0x2ffc9e, _0x5cfb19);
      if (!(_0x91e1d9 === undefined || Array.isArray(_0x91e1d9))) {
        throw TypeError("fieldNames must be an Array");
      }
      this.oneof = _0x91e1d9 || [];
      this.fieldsArray = [];
      this.comment = _0x3fe259;
    }
    _0x57875b.fromJSON = function (_0x280162, _0x29b737) {
      return new _0x57875b(_0x280162, _0x29b737.oneof, _0x29b737.options, _0x29b737.comment);
    };
    _0x57875b.prototype.toJSON = function (_0x26a199) {
      var _0x4a24ca = _0x26a199 ? Boolean(_0x26a199.keepComments) : false;
      return _0x2b11a4.toObject(["options", this.options, "oneof", this.oneof, 'comment', _0x4a24ca ? this.comment : undefined]);
    };
    function _0x2311b1(_0x2801c5) {
      if (_0x2801c5.parent) {
        for (var _0x1e07f9 = 0x0; _0x1e07f9 < _0x2801c5.fieldsArray.length; ++_0x1e07f9) {
          if (!_0x2801c5.fieldsArray[_0x1e07f9].parent) {
            _0x2801c5.parent.add(_0x2801c5.fieldsArray[_0x1e07f9]);
          }
        }
      }
    }
    _0x57875b.prototype.add = function (_0x306c0f) {
      if (!(_0x306c0f instanceof _0x2858ed)) {
        throw TypeError("field must be a Field");
      }
      if (_0x306c0f.parent && _0x306c0f.parent !== this.parent) {
        _0x306c0f.parent.remove(_0x306c0f);
      }
      this.oneof.push(_0x306c0f.name);
      this.fieldsArray.push(_0x306c0f);
      _0x306c0f.partOf = this;
      _0x2311b1(this);
      return this;
    };
    _0x57875b.prototype.remove = function (_0x2129a0) {
      if (!(_0x2129a0 instanceof _0x2858ed)) {
        throw TypeError("field must be a Field");
      }
      var _0xefff9e = this.fieldsArray.indexOf(_0x2129a0);
      if (_0xefff9e < 0x0) {
        throw Error(_0x2129a0 + " is not a member of " + this);
      }
      this.fieldsArray.splice(_0xefff9e, 0x1);
      _0xefff9e = this.oneof.indexOf(_0x2129a0.name);
      if (_0xefff9e > -0x1) {
        this.oneof.splice(_0xefff9e, 0x1);
      }
      _0x2129a0.partOf = null;
      return this;
    };
    _0x57875b.prototype.onAdd = function (_0x19aef9) {
      _0x26a76a.prototype.onAdd.call(this, _0x19aef9);
      var _0x35ba5a = this;
      for (var _0x191887 = 0x0; _0x191887 < this.oneof.length; ++_0x191887) {
        var _0x4bd709 = _0x19aef9.get(this.oneof[_0x191887]);
        if (_0x4bd709 && !_0x4bd709.partOf) {
          _0x4bd709.partOf = _0x35ba5a;
          _0x35ba5a.fieldsArray.push(_0x4bd709);
        }
      }
      _0x2311b1(this);
    };
    _0x57875b.prototype.onRemove = function (_0x4a6f21) {
      var _0x3612bb = 0x0;
      for (var _0x4ed48e; _0x3612bb < this.fieldsArray.length; ++_0x3612bb) {
        if ((_0x4ed48e = this.fieldsArray[_0x3612bb]).parent) {
          _0x4ed48e.parent.remove(_0x4ed48e);
        }
      }
      _0x26a76a.prototype.onRemove.call(this, _0x4a6f21);
    };
    Object.defineProperty(_0x57875b.prototype, "isProto3Optional", {
      'get': function () {
        if (this.fieldsArray == null || this.fieldsArray.length !== 0x1) {
          return false;
        }
        var _0x7ac3b5 = this.fieldsArray[0x0];
        return _0x7ac3b5.options != null && _0x7ac3b5.options.proto3_optional === true;
      }
    });
    _0x57875b.d = function () {
      var _0x1b7b5d = Array(arguments.length);
      var _0x493fbe = 0x0;
      while (_0x493fbe < arguments.length) {
        _0x1b7b5d[_0x493fbe] = arguments[_0x493fbe++];
      }
      return function (_0x31f4ad, _0x4371a7) {
        _0x2b11a4.decorateType(_0x31f4ad.constructor).add(new _0x57875b(_0x4371a7, _0x1b7b5d));
        Object.defineProperty(_0x31f4ad, _0x4371a7, {
          'get': _0x2b11a4.oneOfGetter(_0x1b7b5d),
          'set': _0x2b11a4.oneOfSetter(_0x1b7b5d)
        });
      };
    };
  });
  var M9 = y((_0x2da487, _0x1b9345) => {
    _0x1b9345.exports = _0x3e6f3e;
    _0x3e6f3e.className = "ReflectionObject";
    var _0x670b59 = SY();
    var _0x3e999b = sO();
    var _0x40d156;
    var _0x24913d = {
      'enum_type': 'OPEN',
      'field_presence': "EXPLICIT",
      'json_format': 'ALLOW',
      'message_encoding': "LENGTH_PREFIXED",
      'repeated_field_encoding': "PACKED",
      'utf8_validation': "VERIFY"
    };
    var _0x2c912d = {
      'enum_type': "CLOSED",
      'field_presence': "EXPLICIT",
      'json_format': 'LEGACY_BEST_EFFORT',
      'message_encoding': "LENGTH_PREFIXED",
      'repeated_field_encoding': "EXPANDED",
      'utf8_validation': "NONE"
    };
    var _0x234d89 = {
      'enum_type': 'OPEN',
      'field_presence': "IMPLICIT",
      'json_format': "ALLOW",
      'message_encoding': "LENGTH_PREFIXED",
      'repeated_field_encoding': "PACKED",
      'utf8_validation': "VERIFY"
    };
    function _0x3e6f3e(_0x4db37c, _0x19a2a8) {
      if (!_0x3e999b.isString(_0x4db37c)) {
        throw TypeError("name must be a string");
      }
      if (_0x19a2a8 && !_0x3e999b.isObject(_0x19a2a8)) {
        throw TypeError("options must be an object");
      }
      this.options = _0x19a2a8;
      this.parsedOptions = null;
      this.name = _0x4db37c;
      this._edition = null;
      this._defaultEdition = "proto2";
      this._features = {};
      this._featuresResolved = false;
      this.parent = null;
      this.resolved = false;
      this.comment = null;
      this.filename = null;
    }
    Object.defineProperties(_0x3e6f3e.prototype, {
      'root': {
        'get': function () {
          var _0x489caf = this;
          while (_0x489caf.parent !== null) {
            _0x489caf = _0x489caf.parent;
          }
          return _0x489caf;
        }
      },
      'fullName': {
        'get': function () {
          var _0x2a7e81 = [this.name];
          var _0xc1ccb3 = this.parent;
          while (_0xc1ccb3) {
            _0x2a7e81.unshift(_0xc1ccb3.name);
            _0xc1ccb3 = _0xc1ccb3.parent;
          }
          return _0x2a7e81.join('.');
        }
      }
    });
    _0x3e6f3e.prototype.toJSON = function () {
      throw Error();
    };
    _0x3e6f3e.prototype.onAdd = function (_0xb3c582) {
      if (this.parent && this.parent !== _0xb3c582) {
        this.parent.remove(this);
      }
      this.parent = _0xb3c582;
      this.resolved = false;
      var _0x4e9aff = _0xb3c582.root;
      if (_0x4e9aff instanceof _0x40d156) {
        _0x4e9aff._handleAdd(this);
      }
    };
    _0x3e6f3e.prototype.onRemove = function (_0x21673d) {
      var _0x2b9999 = _0x21673d.root;
      if (_0x2b9999 instanceof _0x40d156) {
        _0x2b9999._handleRemove(this);
      }
      this.parent = null;
      this.resolved = false;
    };
    _0x3e6f3e.prototype.resolve = function () {
      if (this.resolved) {
        return this;
      }
      if (this.root instanceof _0x40d156) {
        this.resolved = true;
      }
      return this;
    };
    _0x3e6f3e.prototype._resolveFeaturesRecursive = function (_0x1419a3) {
      return this._resolveFeatures(this._edition || _0x1419a3);
    };
    _0x3e6f3e.prototype._resolveFeatures = function (_0x54ab33) {
      if (this._featuresResolved) {
        return;
      }
      var _0x1367ba = {};
      if (!_0x54ab33) {
        throw Error("Unknown edition for " + this.fullName);
      }
      var _0x5c87d2 = Object.assign(this.options ? Object.assign({}, this.options.features) : {}, this._inferLegacyProtoFeatures(_0x54ab33));
      if (this._edition) {
        if (_0x54ab33 === 'proto2') {
          _0x1367ba = Object.assign({}, _0x2c912d);
        } else {
          if (_0x54ab33 === "proto3") {
            _0x1367ba = Object.assign({}, _0x234d89);
          } else {
            if (_0x54ab33 === "2023") {
              _0x1367ba = Object.assign({}, _0x24913d);
            } else {
              throw Error("Unknown edition: " + _0x54ab33);
            }
          }
        }
        this._features = Object.assign(_0x1367ba, _0x5c87d2 || {});
        this._featuresResolved = true;
        return;
      }
      if (this.partOf instanceof _0x670b59) {
        var _0x2e76be = Object.assign({}, this.partOf._features);
        this._features = Object.assign(_0x2e76be, _0x5c87d2 || {});
      } else {
        if (this.declaringField) {
          ;
        } else {
          if (this.parent) {
            var _0x579abe = Object.assign({}, this.parent._features);
            this._features = Object.assign(_0x579abe, _0x5c87d2 || {});
          } else {
            throw Error("Unable to find a parent for " + this.fullName);
          }
        }
      }
      if (this.extensionField) {
        this.extensionField._features = this._features;
      }
      this._featuresResolved = true;
    };
    _0x3e6f3e.prototype._inferLegacyProtoFeatures = function () {
      return {};
    };
    _0x3e6f3e.prototype.getOption = function (_0x1b5ecd) {
      if (this.options) {
        return this.options[_0x1b5ecd];
      }
      return;
    };
    _0x3e6f3e.prototype.setOption = function (_0x18fc88, _0x8c7d21, _0x425994) {
      if (!this.options) {
        this.options = {};
      }
      if (/^features\./.test(_0x18fc88)) {
        _0x3e999b.setProperty(this.options, _0x18fc88, _0x8c7d21, _0x425994);
      } else {
        if (!_0x425994 || this.options[_0x18fc88] === undefined) {
          if (this.getOption(_0x18fc88) !== _0x8c7d21) {
            this.resolved = false;
          }
          this.options[_0x18fc88] = _0x8c7d21;
        }
      }
      return this;
    };
    _0x3e6f3e.prototype.setParsedOption = function (_0x32609d, _0x2f2049, _0x333ba3) {
      if (!this.parsedOptions) {
        this.parsedOptions = [];
      }
      var _0xf9540e = this.parsedOptions;
      if (_0x333ba3) {
        var _0x3b41d4 = _0xf9540e.find(function (_0x5a8769) {
          return Object.prototype.hasOwnProperty.call(_0x5a8769, _0x32609d);
        });
        if (_0x3b41d4) {
          var _0x1d948b = _0x3b41d4[_0x32609d];
          _0x3e999b.setProperty(_0x1d948b, _0x333ba3, _0x2f2049);
        } else {
          _0x3b41d4 = {};
          _0x3b41d4[_0x32609d] = _0x3e999b.setProperty({}, _0x333ba3, _0x2f2049);
          _0xf9540e.push(_0x3b41d4);
        }
      } else {
        var _0x31f1fd = {
          _0x32609d: _0x2f2049
        };
        _0xf9540e.push(_0x31f1fd);
      }
      return this;
    };
    _0x3e6f3e.prototype.setOptions = function (_0x45bc3a, _0x13c2a6) {
      if (_0x45bc3a) {
        var _0x38c955 = Object.keys(_0x45bc3a);
        for (var _0x2e8acc = 0x0; _0x2e8acc < _0x38c955.length; ++_0x2e8acc) {
          this.setOption(_0x38c955[_0x2e8acc], _0x45bc3a[_0x38c955[_0x2e8acc]], _0x13c2a6);
        }
      }
      return this;
    };
    _0x3e6f3e.prototype.toString = function () {
      var _0x278e24 = this.constructor.className;
      var _0x17c0ac = this.fullName;
      if (_0x17c0ac.length) {
        return _0x278e24 + " " + _0x17c0ac;
      }
      return _0x278e24;
    };
    _0x3e6f3e.prototype._editionToJSON = function () {
      if (!this._edition || this._edition === "proto3") {
        return;
      }
      return this._edition;
    };
    _0x3e6f3e._configure = function (_0x2ea0ac) {
      _0x40d156 = _0x2ea0ac;
    };
  });
  var Bf = y((_0x57dfa5, _0x38ec30) => {
    _0x38ec30.exports = _0x3857a1;
    var _0xe9cffa = M9();
    ((_0x3857a1.prototype = Object.create(_0xe9cffa.prototype)).constructor = _0x3857a1).className = "Enum";
    var _0x3ed484 = EQ();
    var _0x1a25ed = sO();
    function _0x3857a1(_0x5b9736, _0x339097, _0x3643e0, _0x5d9bd2, _0x146bde, _0x4f17e8) {
      _0xe9cffa.call(this, _0x5b9736, _0x3643e0);
      if (_0x339097 && typeof _0x339097 !== 'object') {
        throw TypeError("values must be an object");
      }
      this.valuesById = {};
      this.values = Object.create(this.valuesById);
      this.comment = _0x5d9bd2;
      this.comments = _0x146bde || {};
      this.valuesOptions = _0x4f17e8;
      this._valuesFeatures = {};
      this.reserved = undefined;
      if (_0x339097) {
        var _0x9ba8b9 = Object.keys(_0x339097);
        for (var _0x992320 = 0x0; _0x992320 < _0x9ba8b9.length; ++_0x992320) {
          if (typeof _0x339097[_0x9ba8b9[_0x992320]] === "number") {
            this.valuesById[this.values[_0x9ba8b9[_0x992320]] = _0x339097[_0x9ba8b9[_0x992320]]] = _0x9ba8b9[_0x992320];
          }
        }
      }
    }
    _0x3857a1.prototype._resolveFeatures = function (_0x4c0185) {
      _0x4c0185 = this._edition || _0x4c0185;
      _0xe9cffa.prototype._resolveFeatures.call(this, _0x4c0185);
      Object.keys(this.values).forEach(_0x577b60 => {
        var _0x7e4b5e = Object.assign({}, this._features);
        this._valuesFeatures[_0x577b60] = Object.assign(_0x7e4b5e, this.valuesOptions && this.valuesOptions[_0x577b60] && this.valuesOptions[_0x577b60].features);
      });
      return this;
    };
    _0x3857a1.fromJSON = function (_0x18b4bf, _0x11b32b) {
      var _0x3a3918 = new _0x3857a1(_0x18b4bf, _0x11b32b.values, _0x11b32b.options, _0x11b32b.comment, _0x11b32b.comments);
      _0x3a3918.reserved = _0x11b32b.reserved;
      if (_0x11b32b.edition) {
        _0x3a3918._edition = _0x11b32b.edition;
      }
      _0x3a3918._defaultEdition = "proto3";
      return _0x3a3918;
    };
    _0x3857a1.prototype.toJSON = function (_0x49745b) {
      var _0x561a0f = _0x49745b ? Boolean(_0x49745b.keepComments) : false;
      return _0x1a25ed.toObject(["edition", this._editionToJSON(), 'options', this.options, "valuesOptions", this.valuesOptions, "values", this.values, "reserved", this.reserved && this.reserved.length ? this.reserved : undefined, "comment", _0x561a0f ? this.comment : undefined, "comments", _0x561a0f ? this.comments : undefined]);
    };
    _0x3857a1.prototype.add = function (_0xd38306, _0x4e5062, _0x4aed20, _0x4fdea5) {
      if (!_0x1a25ed.isString(_0xd38306)) {
        throw TypeError("name must be a string");
      }
      if (!_0x1a25ed.isInteger(_0x4e5062)) {
        throw TypeError("id must be an integer");
      }
      if (this.values[_0xd38306] !== undefined) {
        throw Error("duplicate name '" + _0xd38306 + "' in " + this);
      }
      if (this.isReservedId(_0x4e5062)) {
        throw Error("id " + _0x4e5062 + " is reserved in " + this);
      }
      if (this.isReservedName(_0xd38306)) {
        throw Error("name '" + _0xd38306 + "' is reserved in " + this);
      }
      if (this.valuesById[_0x4e5062] !== undefined) {
        if (!(this.options && this.options.allow_alias)) {
          throw Error("duplicate id " + _0x4e5062 + " in " + this);
        }
        this.values[_0xd38306] = _0x4e5062;
      } else {
        this.valuesById[this.values[_0xd38306] = _0x4e5062] = _0xd38306;
      }
      if (_0x4fdea5) {
        if (this.valuesOptions === undefined) {
          this.valuesOptions = {};
        }
        this.valuesOptions[_0xd38306] = _0x4fdea5 || null;
      }
      this.comments[_0xd38306] = _0x4aed20 || null;
      return this;
    };
    _0x3857a1.prototype.remove = function (_0x1fc848) {
      if (!_0x1a25ed.isString(_0x1fc848)) {
        throw TypeError("name must be a string");
      }
      var _0x2c8947 = this.values[_0x1fc848];
      if (_0x2c8947 == null) {
        throw Error("name '" + _0x1fc848 + "' does not exist in " + this);
      }
      delete this.valuesById[_0x2c8947];
      delete this.values[_0x1fc848];
      delete this.comments[_0x1fc848];
      if (this.valuesOptions) {
        delete this.valuesOptions[_0x1fc848];
      }
      return this;
    };
    _0x3857a1.prototype.isReservedId = function (_0x90a0e8) {
      return _0x3ed484.isReservedId(this.reserved, _0x90a0e8);
    };
    _0x3857a1.prototype.isReservedName = function (_0x397c43) {
      return _0x3ed484.isReservedName(this.reserved, _0x397c43);
    };
  });
  var PL = y((_0x1d3b63, _0x14fcdf) => {
    _0x14fcdf.exports = _0x117921;
    var _0x3ff7a0 = Bf();
    var _0x422482 = UY();
    var _0x26ef22 = sO();
    function _0x5aa79d(_0x9e2186, _0xaee128, _0xf85f9a, _0x5cfa96) {
      return _0xaee128.delimited ? _0x9e2186("types[%i].encode(%s,w.uint32(%i)).uint32(%i)", _0xf85f9a, _0x5cfa96, (_0xaee128.id << 0x3 | 0x3) >>> 0x0, (_0xaee128.id << 0x3 | 0x4) >>> 0x0) : _0x9e2186('types[%i].encode(%s,w.uint32(%i).fork()).ldelim()', _0xf85f9a, _0x5cfa96, (_0xaee128.id << 0x3 | 0x2) >>> 0x0);
    }
    function _0x117921(_0x26b801) {
      var _0x289139 = _0x26ef22.codegen(['m', 'w'], _0x26b801.name + "$encode")("if(!w)")("w=Writer.create()");
      var _0x1b1f45;
      var _0x307e00;
      var _0xf233f0 = _0x26b801.fieldsArray.slice().sort(_0x26ef22.compareFieldsById);
      for (var _0x1b1f45 = 0x0; _0x1b1f45 < _0xf233f0.length; ++_0x1b1f45) {
        var _0x4118cd = _0xf233f0[_0x1b1f45].resolve();
        var _0x5274b8 = _0x26b801._fieldsArray.indexOf(_0x4118cd);
        var _0x16515c = _0x4118cd.resolvedType instanceof _0x3ff7a0 ? "int32" : _0x4118cd.type;
        var _0x52ed14 = _0x422482.basic[_0x16515c];
        _0x307e00 = 'm' + _0x26ef22.safeProp(_0x4118cd.name);
        if (_0x4118cd.map) {
          _0x289139('if(%s!=null&&Object.hasOwnProperty.call(m,%j)){', _0x307e00, _0x4118cd.name)("for(var ks=Object.keys(%s),i=0;i<ks.length;++i){", _0x307e00)('w.uint32(%i).fork().uint32(%i).%s(ks[i])', (_0x4118cd.id << 0x3 | 0x2) >>> 0x0, 0x8 | _0x422482.mapKey[_0x4118cd.keyType], _0x4118cd.keyType);
          if (_0x52ed14 === undefined) {
            _0x289139("types[%i].encode(%s[ks[i]],w.uint32(18).fork()).ldelim().ldelim()", _0x5274b8, _0x307e00);
          } else {
            _0x289139(".uint32(%i).%s(%s[ks[i]]).ldelim()", 0x10 | _0x52ed14, _0x16515c, _0x307e00);
          }
          _0x289139('}')('}');
        } else {
          if (_0x4118cd.repeated) {
            _0x289139("if(%s!=null&&%s.length){", _0x307e00, _0x307e00);
            if (_0x4118cd.packed && _0x422482.packed[_0x16515c] !== undefined) {
              _0x289139("w.uint32(%i).fork()", (_0x4118cd.id << 0x3 | 0x2) >>> 0x0)("for(var i=0;i<%s.length;++i)", _0x307e00)("w.%s(%s[i])", _0x16515c, _0x307e00)("w.ldelim()");
            } else {
              _0x289139("for(var i=0;i<%s.length;++i)", _0x307e00);
              if (_0x52ed14 === undefined) {
                _0x5aa79d(_0x289139, _0x4118cd, _0x5274b8, _0x307e00 + '[i]');
              } else {
                _0x289139("w.uint32(%i).%s(%s[i])", (_0x4118cd.id << 0x3 | _0x52ed14) >>> 0x0, _0x16515c, _0x307e00);
              }
            }
            _0x289139('}');
          } else {
            if (_0x4118cd.optional) {
              _0x289139('if(%s!=null&&Object.hasOwnProperty.call(m,%j))', _0x307e00, _0x4118cd.name);
            }
            if (_0x52ed14 === undefined) {
              _0x5aa79d(_0x289139, _0x4118cd, _0x5274b8, _0x307e00);
            } else {
              _0x289139("w.uint32(%i).%s(%s)", (_0x4118cd.id << 0x3 | _0x52ed14) >>> 0x0, _0x16515c, _0x307e00);
            }
          }
        }
      }
      return _0x289139("return w");
    }
  });
  var Jc = y((_0xd3f481, _0x5aa9dd) => {
    var _0x5b4049 = _0x5aa9dd.exports = I9();
    _0x5b4049.build = "light";
    function _0x4089a7(_0x1d783c, _0x29a306, _0x14a0ec) {
      if (typeof _0x29a306 === "function") {
        _0x14a0ec = _0x29a306;
        _0x29a306 = new _0x5b4049.Root();
      } else {
        if (!_0x29a306) {
          _0x29a306 = new _0x5b4049.Root();
        }
      }
      return _0x29a306.load(_0x1d783c, _0x14a0ec);
    }
    _0x5b4049.load = _0x4089a7;
    function _0x2fb08a(_0x1db784, _0x57f4e8) {
      if (!_0x57f4e8) {
        _0x57f4e8 = new _0x5b4049.Root();
      }
      return _0x57f4e8.loadSync(_0x1db784);
    }
    _0x5b4049.loadSync = _0x2fb08a;
    _0x5b4049.encoder = PL();
    _0x5b4049.decoder = zL();
    _0x5b4049.verifier = AL();
    _0x5b4049.converter = IL();
    _0x5b4049.ReflectionObject = M9();
    _0x5b4049.Namespace = EQ();
    _0x5b4049.Root = dK();
    _0x5b4049.Enum = Bf();
    _0x5b4049.Type = jK();
    _0x5b4049.Field = L9();
    _0x5b4049.OneOf = SY();
    _0x5b4049.MapField = CK();
    _0x5b4049.Service = $K();
    _0x5b4049.Method = qK();
    _0x5b4049.Message = uK();
    _0x5b4049.wrappers = LL();
    _0x5b4049.types = UY();
    _0x5b4049.util = sO();
    _0x5b4049.ReflectionObject._configure(_0x5b4049.Root);
    _0x5b4049.Namespace._configure(_0x5b4049.Type, _0x5b4049.Service, _0x5b4049.Enum);
    _0x5b4049.Root._configure(_0x5b4049.Type);
    _0x5b4049.Field._configure(_0x5b4049.Type);
  });
  var jL = y((_0x22110a, _0x40758d) => {
    _0x40758d.exports = _0x49bc64;
    var _0x4f816a = /[\s{}=;:[\],'"()<>]/g;
    var _0x38fc8f = /(?:"([^"\\]*(?:\\.[^"\\]*)*)")/g;
    var _0x46324b = /(?:'([^'\\]*(?:\\.[^'\\]*)*)')/g;
    var _0x14e713 = /^ *[*/]+ */;
    var _0x5be8a7 = /^\s*\*?\/*/;
    var _0x5eff1f = /\n/g;
    var _0xf38438 = /\s/;
    var _0x2a9d79 = /\\(.?)/g;
    var _0x441378 = {
      '0': "\0",
      'r': "\r",
      'n': "\n",
      't': "\t"
    };
    function _0x3bdc95(_0x16942f) {
      return _0x16942f.replace(_0x2a9d79, function (_0x2c5e24, _0x70dc85) {
        switch (_0x70dc85) {
          case "\\":
          case '':
            return _0x70dc85;
          default:
            return _0x441378[_0x70dc85] || '';
        }
      });
    }
    _0x49bc64.unescape = _0x3bdc95;
    function _0x49bc64(_0x475658, _0x4a0055) {
      _0x475658 = _0x475658.toString();
      var _0x273df7 = 0x0;
      var _0x592f07 = _0x475658.length;
      var _0x3aabbc = 0x1;
      var _0xa066e0 = 0x0;
      var _0x4578b9 = {};
      var _0x1ea096 = [];
      var _0x110551 = null;
      function _0x15a0ee(_0x50eba7) {
        return Error("illegal " + _0x50eba7 + " (line " + _0x3aabbc + ')');
      }
      function _0xa1cd2b() {
        var _0x48f8c0 = _0x110551 === "'" ? _0x46324b : _0x38fc8f;
        _0x48f8c0.lastIndex = _0x273df7 - 0x1;
        var _0x467e14 = _0x48f8c0.exec(_0x475658);
        if (!_0x467e14) {
          throw _0x15a0ee('string');
        }
        _0x273df7 = _0x48f8c0.lastIndex;
        _0xb6994c(_0x110551);
        _0x110551 = null;
        return _0x3bdc95(_0x467e14[0x1]);
      }
      function _0x533011(_0x4dffb4) {
        return _0x475658.charAt(_0x4dffb4);
      }
      function _0x446b7d(_0x605e88, _0x2db932, _0x54a50c) {
        var _0x354934 = {
          'type': _0x475658.charAt(_0x605e88++),
          'lineEmpty': false,
          'leading': _0x54a50c
        };
        var _0x5905fb;
        if (_0x4a0055) {
          _0x5905fb = 0x2;
        } else {
          _0x5905fb = 0x3;
        }
        var _0x2a340d = _0x605e88 - _0x5905fb;
        var _0x45374a;
        do {
          if (--_0x2a340d < 0x0 || (_0x45374a = _0x475658.charAt(_0x2a340d)) === "\n") {
            _0x354934.lineEmpty = true;
            break;
          }
        } while (_0x45374a === " " || _0x45374a === "\t");
        var _0xb58fbc = _0x475658.substring(_0x605e88, _0x2db932).split(_0x5eff1f);
        for (var _0xcb62e7 = 0x0; _0xcb62e7 < _0xb58fbc.length; ++_0xcb62e7) {
          _0xb58fbc[_0xcb62e7] = _0xb58fbc[_0xcb62e7].replace(_0x4a0055 ? _0x5be8a7 : _0x14e713, '').trim();
        }
        _0x354934.text = _0xb58fbc.join("\n").trim();
        _0x4578b9[_0x3aabbc] = _0x354934;
        _0xa066e0 = _0x3aabbc;
      }
      function _0x55fb82(_0x20136) {
        var _0x1dfb99 = _0x2e330a(_0x20136);
        var _0x148277 = _0x475658.substring(_0x20136, _0x1dfb99);
        var _0x32bdbd = /^\s*\/\//.test(_0x148277);
        return _0x32bdbd;
      }
      function _0x2e330a(_0xe82ede) {
        var _0x36242c = _0xe82ede;
        while (_0x36242c < _0x592f07 && _0x533011(_0x36242c) !== "\n") {
          _0x36242c++;
        }
        return _0x36242c;
      }
      function _0x2a4ea8() {
        if (_0x1ea096.length > 0x0) {
          return _0x1ea096.shift();
        }
        if (_0x110551) {
          return _0xa1cd2b();
        }
        var _0x19e969;
        var _0x5a558c;
        var _0x131438;
        var _0x4ea001;
        var _0x3d8df3;
        var _0x43ade8 = _0x273df7 === 0x0;
        do {
          if (_0x273df7 === _0x592f07) {
            return null;
          }
          _0x19e969 = false;
          while (_0xf38438.test(_0x131438 = _0x533011(_0x273df7))) {
            if (_0x131438 === "\n") {
              _0x43ade8 = true;
              ++_0x3aabbc;
            }
            if (++_0x273df7 === _0x592f07) {
              return null;
            }
          }
          if (_0x533011(_0x273df7) === '/') {
            if (++_0x273df7 === _0x592f07) {
              throw _0x15a0ee("comment");
            }
            if (_0x533011(_0x273df7) === '/') {
              if (!_0x4a0055) {
                _0x3d8df3 = _0x533011(_0x4ea001 = _0x273df7 + 0x1) === '/';
                while (_0x533011(++_0x273df7) !== "\n") {
                  if (_0x273df7 === _0x592f07) {
                    return null;
                  }
                }
                ++_0x273df7;
                if (_0x3d8df3) {
                  _0x446b7d(_0x4ea001, _0x273df7 - 0x1, _0x43ade8);
                  _0x43ade8 = true;
                }
                ++_0x3aabbc;
                _0x19e969 = true;
              } else {
                _0x4ea001 = _0x273df7;
                _0x3d8df3 = false;
                if (_0x55fb82(_0x273df7 - 0x1)) {
                  _0x3d8df3 = true;
                  do {
                    _0x273df7 = _0x2e330a(_0x273df7);
                    if (_0x273df7 === _0x592f07) {
                      break;
                    }
                    _0x273df7++;
                    if (!_0x43ade8) {
                      break;
                    }
                  } while (_0x55fb82(_0x273df7));
                } else {
                  _0x273df7 = Math.min(_0x592f07, _0x2e330a(_0x273df7) + 0x1);
                }
                if (_0x3d8df3) {
                  _0x446b7d(_0x4ea001, _0x273df7, _0x43ade8);
                  _0x43ade8 = true;
                }
                _0x3aabbc++;
                _0x19e969 = true;
              }
            } else {
              if ((_0x131438 = _0x533011(_0x273df7)) === '*') {
                _0x4ea001 = _0x273df7 + 0x1;
                _0x3d8df3 = _0x4a0055 || _0x533011(_0x4ea001) === '*';
                do {
                  if (_0x131438 === "\n") {
                    ++_0x3aabbc;
                  }
                  if (++_0x273df7 === _0x592f07) {
                    throw _0x15a0ee("comment");
                  }
                  _0x5a558c = _0x131438;
                  _0x131438 = _0x533011(_0x273df7);
                } while (_0x5a558c !== '*' || _0x131438 !== '/');
                ++_0x273df7;
                if (_0x3d8df3) {
                  _0x446b7d(_0x4ea001, _0x273df7 - 0x2, _0x43ade8);
                  _0x43ade8 = true;
                }
                _0x19e969 = true;
              } else {
                return '/';
              }
            }
          }
        } while (_0x19e969);
        var _0x1a252e = _0x273df7;
        _0x4f816a.lastIndex = 0x0;
        var _0x538a84 = _0x4f816a.test(_0x533011(_0x1a252e++));
        if (!_0x538a84) {
          while (_0x1a252e < _0x592f07 && !_0x4f816a.test(_0x533011(_0x1a252e))) {
            ++_0x1a252e;
          }
        }
        var _0x22738b = _0x475658.substring(_0x273df7, _0x273df7 = _0x1a252e);
        if (_0x22738b === "\"" || _0x22738b === "'") {
          _0x110551 = _0x22738b;
        }
        return _0x22738b;
      }
      function _0xb6994c(_0x22794e) {
        _0x1ea096.push(_0x22794e);
      }
      function _0x24d941() {
        if (!_0x1ea096.length) {
          var _0xb2cc = _0x2a4ea8();
          if (_0xb2cc === null) {
            return null;
          }
          _0xb6994c(_0xb2cc);
        }
        return _0x1ea096[0x0];
      }
      function _0xe92baf(_0x4e70fd, _0x5ac54f) {
        var _0x2e714f = _0x24d941();
        var _0x341aaf = _0x2e714f === _0x4e70fd;
        if (_0x341aaf) {
          _0x2a4ea8();
          return true;
        }
        if (!_0x5ac54f) {
          throw _0x15a0ee("token '" + _0x2e714f + "', '" + _0x4e70fd + "' expected");
        }
        return false;
      }
      function _0x4aa991(_0x5d1b1e) {
        var _0x15f52a = null;
        var _0xce3ba3;
        if (_0x5d1b1e === undefined) {
          _0xce3ba3 = _0x4578b9[_0x3aabbc - 0x1];
          delete _0x4578b9[_0x3aabbc - 0x1];
          if (_0xce3ba3 && (_0x4a0055 || _0xce3ba3.type === '*' || _0xce3ba3.lineEmpty)) {
            _0x15f52a = _0xce3ba3.leading ? _0xce3ba3.text : null;
          }
        } else {
          if (_0xa066e0 < _0x5d1b1e) {
            _0x24d941();
          }
          _0xce3ba3 = _0x4578b9[_0x5d1b1e];
          delete _0x4578b9[_0x5d1b1e];
          if (_0xce3ba3 && !_0xce3ba3.lineEmpty && (_0x4a0055 || _0xce3ba3.type === '/')) {
            _0x15f52a = _0xce3ba3.leading ? null : _0xce3ba3.text;
          }
        }
        return _0x15f52a;
      }
      return Object.defineProperty({
        'next': _0x2a4ea8,
        'peek': _0x24d941,
        'push': _0xb6994c,
        'skip': _0xe92baf,
        'cmnt': _0x4aa991
      }, 'line', {
        'get': function () {
          return _0x3aabbc;
        }
      });
    }
  });
  var Ec = y((_0x41a523, _0x530560) => {
    _0x530560.exports = _0x380689;
    _0x380689.filename = null;
    _0x380689.defaults = {
      'keepCase': false
    };
    var _0x5b8cc6 = jL();
    var _0x39db89 = dK();
    var _0x156567 = jK();
    var _0x4dc179 = L9();
    var _0x167a20 = CK();
    var _0x45df46 = SY();
    var _0x57896d = Bf();
    var _0x312719 = $K();
    var _0x329e32 = qK();
    var _0x5671c0 = M9();
    var _0x496153 = UY();
    var _0x35bc9a = sO();
    var _0x3c065e = /^[1-9][0-9]*$/;
    var _0x131bdc = /^-?[1-9][0-9]*$/;
    var _0x2fe825 = /^0[x][0-9a-fA-F]+$/;
    var _0x80da85 = /^-?0[x][0-9a-fA-F]+$/;
    var _0x282df4 = /^0[0-7]+$/;
    var _0x7f9b5e = /^-?0[0-7]+$/;
    var _0x33034c = /^(?![eE])[0-9]*(?:\.[0-9]*)?(?:[eE][+-]?[0-9]+)?$/;
    var _0x29311f = /^[a-zA-Z_][a-zA-Z_0-9]*$/;
    var _0x49e45a = /^(?:\.?[a-zA-Z_][a-zA-Z_0-9]*)(?:\.[a-zA-Z_][a-zA-Z_0-9]*)*$/;
    function _0x380689(_0x4d488c, _0x12c0fc, _0x640d9f) {
      if (!(_0x12c0fc instanceof _0x39db89)) {
        _0x640d9f = _0x12c0fc;
        _0x12c0fc = new _0x39db89();
      }
      if (!_0x640d9f) {
        _0x640d9f = _0x380689.defaults;
      }
      var _0x2a1883 = _0x640d9f.preferTrailingComment || false;
      var _0x176620 = _0x5b8cc6(_0x4d488c, _0x640d9f.alternateCommentMode || false);
      var _0x97c6b1 = _0x176620.next;
      var _0x1bf768 = _0x176620.push;
      var _0x3dd54b = _0x176620.peek;
      var _0x25d8b9 = _0x176620.skip;
      var _0x120556 = _0x176620.cmnt;
      var _0x540ca6 = true;
      var _0x4aac37;
      var _0x3f42ca;
      var _0x27c275;
      var _0x1809ea = 'proto2';
      var _0x53a00e = _0x12c0fc;
      var _0x356031 = [];
      var _0x518deb = {};
      var _0x578d21 = _0x640d9f.keepCase ? function (_0x113a7b) {
        return _0x113a7b;
      } : _0x35bc9a.camelCase;
      function _0x2ac445() {
        _0x356031.forEach(_0x47029e => {
          _0x47029e._edition = _0x1809ea;
          Object.keys(_0x518deb).forEach(_0xad4584 => {
            if (_0x47029e.getOption(_0xad4584) !== undefined) {
              return;
            }
            _0x47029e.setOption(_0xad4584, _0x518deb[_0xad4584], true);
          });
        });
      }
      function _0x383e94(_0x1ea106, _0x27e4d1, _0x4b23c4) {
        var _0x4003bb = _0x380689.filename;
        if (!_0x4b23c4) {
          _0x380689.filename = null;
        }
        return Error("illegal " + (_0x27e4d1 || "token") + " '" + _0x1ea106 + "' (" + (_0x4003bb ? _0x4003bb + ", " : '') + "line " + _0x176620.line + ')');
      }
      function _0x561f8a() {
        var _0x7cd51 = [];
        var _0x290a37;
        do {
          if ((_0x290a37 = _0x97c6b1()) !== "\"" && _0x290a37 !== "'") {
            throw _0x383e94(_0x290a37);
          }
          _0x7cd51.push(_0x97c6b1());
          _0x25d8b9(_0x290a37);
          _0x290a37 = _0x3dd54b();
        } while (_0x290a37 === "\"" || _0x290a37 === "'");
        return _0x7cd51.join('');
      }
      function _0x4d9a25(_0x203f8e) {
        var _0x432f0a = _0x97c6b1();
        switch (_0x432f0a) {
          case "'":
          case "\"":
            _0x1bf768(_0x432f0a);
            return _0x561f8a();
          case 'true':
          case "TRUE":
            return true;
          case 'false':
          case "FALSE":
            return false;
        }
        try {
          return _0x2f7fa8(_0x432f0a, true);
        } catch (_0x1670ac) {
          if (_0x203f8e && _0x49e45a.test(_0x432f0a)) {
            return _0x432f0a;
          }
          throw _0x383e94(_0x432f0a, "value");
        }
      }
      function _0x4a48fc(_0x18e49f, _0x520ff3) {
        var _0x402638;
        var _0x24d0d5;
        do {
          if (_0x520ff3 && ((_0x402638 = _0x3dd54b()) === "\"" || _0x402638 === "'")) {
            var _0x1a8825 = _0x561f8a();
            _0x18e49f.push(_0x1a8825);
            if (_0x1809ea >= 0x7e7) {
              throw _0x383e94(_0x1a8825, 'id');
            }
          } else {
            try {
              _0x18e49f.push([_0x24d0d5 = _0x2f27b1(_0x97c6b1()), _0x25d8b9('to', true) ? _0x2f27b1(_0x97c6b1()) : _0x24d0d5]);
            } catch (_0x594a60) {
              if (_0x520ff3 && _0x49e45a.test(_0x402638) && _0x1809ea >= 0x7e7) {
                _0x18e49f.push(_0x402638);
              } else {
                throw _0x594a60;
              }
            }
          }
        } while (_0x25d8b9(',', true));
        var _0x3dc2bb = {
          'options': undefined
        };
        _0x3dc2bb.setOption = function (_0x3086d6, _0x23d038) {
          if (this.options === undefined) {
            this.options = {};
          }
          this.options[_0x3086d6] = _0x23d038;
        };
        _0x1f409e(_0x3dc2bb, function (_0x44ddaf) {
          if (_0x44ddaf === "option") {
            _0x52d8ac(_0x3dc2bb, _0x44ddaf);
            _0x25d8b9(';');
          } else {
            throw _0x383e94(_0x44ddaf);
          }
        }, function () {
          _0x3f3fa4(_0x3dc2bb);
        });
      }
      function _0x2f7fa8(_0x594c0a, _0x53846a) {
        var _0x30cac1 = 0x1;
        if (_0x594c0a.charAt(0x0) === '-') {
          _0x30cac1 = -0x1;
          _0x594c0a = _0x594c0a.substring(0x1);
        }
        switch (_0x594c0a) {
          case "inf":
          case "INF":
          case "Inf":
            return _0x30cac1 * Infinity;
          case "nan":
          case "NAN":
          case "Nan":
          case "NaN":
            return NaN;
          case '0':
            return 0x0;
        }
        if (_0x3c065e.test(_0x594c0a)) {
          return _0x30cac1 * parseInt(_0x594c0a, 0xa);
        }
        if (_0x2fe825.test(_0x594c0a)) {
          return _0x30cac1 * parseInt(_0x594c0a, 0x10);
        }
        if (_0x282df4.test(_0x594c0a)) {
          return _0x30cac1 * parseInt(_0x594c0a, 0x8);
        }
        if (_0x33034c.test(_0x594c0a)) {
          return _0x30cac1 * parseFloat(_0x594c0a);
        }
        throw _0x383e94(_0x594c0a, "number", _0x53846a);
      }
      function _0x2f27b1(_0x499be9, _0x5334b8) {
        switch (_0x499be9) {
          case 'max':
          case "MAX":
          case "Max":
            return 0x1fffffff;
          case '0':
            return 0x0;
        }
        if (!_0x5334b8 && _0x499be9.charAt(0x0) === '-') {
          throw _0x383e94(_0x499be9, 'id');
        }
        if (_0x131bdc.test(_0x499be9)) {
          return parseInt(_0x499be9, 0xa);
        }
        if (_0x80da85.test(_0x499be9)) {
          return parseInt(_0x499be9, 0x10);
        }
        if (_0x7f9b5e.test(_0x499be9)) {
          return parseInt(_0x499be9, 0x8);
        }
        throw _0x383e94(_0x499be9, 'id');
      }
      function _0x2d72f2() {
        if (_0x4aac37 !== undefined) {
          throw _0x383e94("package");
        }
        _0x4aac37 = _0x97c6b1();
        if (!_0x49e45a.test(_0x4aac37)) {
          throw _0x383e94(_0x4aac37, 'name');
        }
        _0x53a00e = _0x53a00e.define(_0x4aac37);
        _0x25d8b9(';');
      }
      function _0x261360() {
        var _0x73265 = _0x3dd54b();
        var _0x3629d3;
        switch (_0x73265) {
          case 'weak':
            _0x3629d3 = _0x27c275 || (_0x27c275 = []);
            _0x97c6b1();
            break;
          case "public":
            _0x97c6b1();
          default:
            _0x3629d3 = _0x3f42ca || (_0x3f42ca = []);
            break;
        }
        _0x73265 = _0x561f8a();
        _0x25d8b9(';');
        _0x3629d3.push(_0x73265);
      }
      function _0x467f35() {
        _0x25d8b9('=');
        _0x1809ea = _0x561f8a();
        if (_0x1809ea < 0x7e7) {
          throw _0x383e94(_0x1809ea, "syntax");
        }
        _0x25d8b9(';');
      }
      function _0x4885fa() {
        _0x25d8b9('=');
        _0x1809ea = _0x561f8a();
        if (!['2023'].includes(_0x1809ea)) {
          throw _0x383e94(_0x1809ea, "edition");
        }
        _0x25d8b9(';');
      }
      function _0x245046(_0x247bf9, _0x15cbf4) {
        switch (_0x15cbf4) {
          case "option":
            _0x52d8ac(_0x247bf9, _0x15cbf4);
            _0x25d8b9(';');
            return true;
          case "message":
            _0x509c70(_0x247bf9, _0x15cbf4);
            return true;
          case "enum":
            _0x1529a4(_0x247bf9, _0x15cbf4);
            return true;
          case "service":
            _0x399c9d(_0x247bf9, _0x15cbf4);
            return true;
          case "extend":
            _0x338565(_0x247bf9, _0x15cbf4);
            return true;
        }
        return false;
      }
      function _0x1f409e(_0x1d8162, _0x17825b, _0x3f5bd0) {
        var _0x980ae3 = _0x176620.line;
        if (_0x1d8162) {
          if (typeof _0x1d8162.comment !== 'string') {
            _0x1d8162.comment = _0x120556();
          }
          _0x1d8162.filename = _0x380689.filename;
        }
        if (_0x25d8b9('{', true)) {
          var _0x3b86ab;
          while ((_0x3b86ab = _0x97c6b1()) !== '}') {
            _0x17825b(_0x3b86ab);
          }
          _0x25d8b9(';', true);
        } else {
          if (_0x3f5bd0) {
            _0x3f5bd0();
          }
          _0x25d8b9(';');
          if (_0x1d8162 && (typeof _0x1d8162.comment !== "string" || _0x2a1883)) {
            _0x1d8162.comment = _0x120556(_0x980ae3) || _0x1d8162.comment;
          }
        }
      }
      function _0x509c70(_0x35335f, _0xa03d71) {
        if (!_0x29311f.test(_0xa03d71 = _0x97c6b1())) {
          throw _0x383e94(_0xa03d71, "type name");
        }
        var _0x236b1b = new _0x156567(_0xa03d71);
        _0x1f409e(_0x236b1b, function (_0x1e0082) {
          if (_0x245046(_0x236b1b, _0x1e0082)) {
            return;
          }
          switch (_0x1e0082) {
            case 'map':
              _0x374463(_0x236b1b, _0x1e0082);
              break;
            case 'required':
              if (_0x1809ea !== "proto2") {
                throw _0x383e94(_0x1e0082);
              }
            case "repeated":
              _0x324670(_0x236b1b, _0x1e0082);
              break;
            case "optional":
              if (_0x1809ea === 'proto3') {
                _0x324670(_0x236b1b, "proto3_optional");
              } else {
                if (_0x1809ea !== "proto2") {
                  throw _0x383e94(_0x1e0082);
                } else {
                  _0x324670(_0x236b1b, "optional");
                }
              }
              break;
            case "oneof":
              _0x53b8a9(_0x236b1b, _0x1e0082);
              break;
            case "extensions":
              _0x4a48fc(_0x236b1b.extensions || (_0x236b1b.extensions = []));
              break;
            case 'reserved':
              _0x4a48fc(_0x236b1b.reserved || (_0x236b1b.reserved = []), true);
              break;
            default:
              if (_0x1809ea === "proto2" || !_0x49e45a.test(_0x1e0082)) {
                throw _0x383e94(_0x1e0082);
              }
              _0x1bf768(_0x1e0082);
              _0x324670(_0x236b1b, "optional");
              break;
          }
        });
        _0x35335f.add(_0x236b1b);
        if (_0x35335f === _0x53a00e) {
          _0x356031.push(_0x236b1b);
        }
      }
      function _0x324670(_0x586e24, _0xbb3734, _0xbc94ab) {
        var _0x3bda31 = _0x97c6b1();
        if (_0x3bda31 === "group") {
          _0xf4739d(_0x586e24, _0xbb3734);
          return;
        }
        while (_0x3bda31.endsWith('.') || _0x3dd54b().startsWith('.')) {
          _0x3bda31 += _0x97c6b1();
        }
        if (!_0x49e45a.test(_0x3bda31)) {
          throw _0x383e94(_0x3bda31, 'type');
        }
        var _0x50109e = _0x97c6b1();
        if (!_0x29311f.test(_0x50109e)) {
          throw _0x383e94(_0x50109e, 'name');
        }
        _0x50109e = _0x578d21(_0x50109e);
        _0x25d8b9('=');
        var _0x237e41 = new _0x4dc179(_0x50109e, _0x2f27b1(_0x97c6b1()), _0x3bda31, _0xbb3734, _0xbc94ab);
        _0x1f409e(_0x237e41, function (_0x418f04) {
          if (_0x418f04 === "option") {
            _0x52d8ac(_0x237e41, _0x418f04);
            _0x25d8b9(';');
          } else {
            throw _0x383e94(_0x418f04);
          }
        }, function () {
          _0x3f3fa4(_0x237e41);
        });
        if (_0xbb3734 === "proto3_optional") {
          var _0x36af5b = new _0x45df46('_' + _0x50109e);
          _0x237e41.setOption("proto3_optional", true);
          _0x36af5b.add(_0x237e41);
          _0x586e24.add(_0x36af5b);
        } else {
          _0x586e24.add(_0x237e41);
        }
        if (_0x586e24 === _0x53a00e) {
          _0x356031.push(_0x237e41);
        }
      }
      function _0xf4739d(_0x110504, _0x111b39) {
        if (_0x1809ea >= 0x7e7) {
          throw _0x383e94("group");
        }
        var _0x18c61d = _0x97c6b1();
        if (!_0x29311f.test(_0x18c61d)) {
          throw _0x383e94(_0x18c61d, "name");
        }
        var _0x1b8139 = _0x35bc9a.lcFirst(_0x18c61d);
        if (_0x18c61d === _0x1b8139) {
          _0x18c61d = _0x35bc9a.ucFirst(_0x18c61d);
        }
        _0x25d8b9('=');
        var _0x1d4890 = _0x2f27b1(_0x97c6b1());
        var _0x3ce27f = new _0x156567(_0x18c61d);
        _0x3ce27f.group = true;
        var _0x436d3a = new _0x4dc179(_0x1b8139, _0x1d4890, _0x18c61d, _0x111b39);
        _0x436d3a.filename = _0x380689.filename;
        _0x1f409e(_0x3ce27f, function (_0x373e2f) {
          switch (_0x373e2f) {
            case "option":
              _0x52d8ac(_0x3ce27f, _0x373e2f);
              _0x25d8b9(';');
              break;
            case "required":
            case "repeated":
              _0x324670(_0x3ce27f, _0x373e2f);
              break;
            case "optional":
              if (_0x1809ea === "proto3") {
                _0x324670(_0x3ce27f, "proto3_optional");
              } else {
                _0x324670(_0x3ce27f, "optional");
              }
              break;
            case "message":
              _0x509c70(_0x3ce27f, _0x373e2f);
              break;
            case "enum":
              _0x1529a4(_0x3ce27f, _0x373e2f);
              break;
            case 'reserved':
              _0x4a48fc(_0x3ce27f.reserved || (_0x3ce27f.reserved = []), true);
              break;
            default:
              throw _0x383e94(_0x373e2f);
          }
        });
        _0x110504.add(_0x3ce27f).add(_0x436d3a);
      }
      function _0x374463(_0xcace27) {
        _0x25d8b9('<');
        var _0x216a99 = _0x97c6b1();
        if (_0x496153.mapKey[_0x216a99] === undefined) {
          throw _0x383e94(_0x216a99, "type");
        }
        _0x25d8b9(',');
        var _0x3b176e = _0x97c6b1();
        if (!_0x49e45a.test(_0x3b176e)) {
          throw _0x383e94(_0x3b176e, 'type');
        }
        _0x25d8b9('>');
        var _0x19f437 = _0x97c6b1();
        if (!_0x29311f.test(_0x19f437)) {
          throw _0x383e94(_0x19f437, "name");
        }
        _0x25d8b9('=');
        var _0x29e8c5 = new _0x167a20(_0x578d21(_0x19f437), _0x2f27b1(_0x97c6b1()), _0x216a99, _0x3b176e);
        _0x1f409e(_0x29e8c5, function (_0xe957fd) {
          if (_0xe957fd === 'option') {
            _0x52d8ac(_0x29e8c5, _0xe957fd);
            _0x25d8b9(';');
          } else {
            throw _0x383e94(_0xe957fd);
          }
        }, function () {
          _0x3f3fa4(_0x29e8c5);
        });
        _0xcace27.add(_0x29e8c5);
      }
      function _0x53b8a9(_0x3ab0b8, _0x543dd8) {
        if (!_0x29311f.test(_0x543dd8 = _0x97c6b1())) {
          throw _0x383e94(_0x543dd8, "name");
        }
        var _0x331c2f = new _0x45df46(_0x578d21(_0x543dd8));
        _0x1f409e(_0x331c2f, function (_0x4f9377) {
          if (_0x4f9377 === "option") {
            _0x52d8ac(_0x331c2f, _0x4f9377);
            _0x25d8b9(';');
          } else {
            _0x1bf768(_0x4f9377);
            _0x324670(_0x331c2f, 'optional');
          }
        });
        _0x3ab0b8.add(_0x331c2f);
      }
      function _0x1529a4(_0x167dec, _0x47407d) {
        if (!_0x29311f.test(_0x47407d = _0x97c6b1())) {
          throw _0x383e94(_0x47407d, "name");
        }
        var _0x34984e = new _0x57896d(_0x47407d);
        _0x1f409e(_0x34984e, function (_0x489aa8) {
          switch (_0x489aa8) {
            case "option":
              _0x52d8ac(_0x34984e, _0x489aa8);
              _0x25d8b9(';');
              break;
            case "reserved":
              _0x4a48fc(_0x34984e.reserved || (_0x34984e.reserved = []), true);
              if (_0x34984e.reserved === undefined) {
                _0x34984e.reserved = [];
              }
              break;
            default:
              _0x392fa2(_0x34984e, _0x489aa8);
          }
        });
        _0x167dec.add(_0x34984e);
        if (_0x167dec === _0x53a00e) {
          _0x356031.push(_0x34984e);
        }
      }
      function _0x392fa2(_0x317751, _0x3bd1b0) {
        if (!_0x29311f.test(_0x3bd1b0)) {
          throw _0x383e94(_0x3bd1b0, "name");
        }
        _0x25d8b9('=');
        var _0x2448cb = _0x2f27b1(_0x97c6b1(), true);
        var _0x166874 = {
          'options': undefined
        };
        _0x166874.getOption = function (_0x36614f) {
          return this.options[_0x36614f];
        };
        _0x166874.setOption = function (_0x3e26a, _0x2ab4b9) {
          _0x5671c0.prototype.setOption.call(_0x166874, _0x3e26a, _0x2ab4b9);
        };
        _0x166874.setParsedOption = function () {
          return;
        };
        _0x1f409e(_0x166874, function (_0x54947c) {
          if (_0x54947c === "option") {
            _0x52d8ac(_0x166874, _0x54947c);
            _0x25d8b9(';');
          } else {
            throw _0x383e94(_0x54947c);
          }
        }, function () {
          _0x3f3fa4(_0x166874);
        });
        _0x317751.add(_0x3bd1b0, _0x2448cb, _0x166874.comment, _0x166874.parsedOptions || _0x166874.options);
      }
      function _0x52d8ac(_0x39bbd4, _0x5f6afe) {
        var _0x49a720;
        var _0x37338f;
        var _0x2e0ed9 = true;
        if (_0x5f6afe === "option") {
          _0x5f6afe = _0x97c6b1();
        }
        while (_0x5f6afe !== '=') {
          if (_0x5f6afe === '(') {
            var _0x53c8a5 = _0x97c6b1();
            _0x25d8b9(')');
            _0x5f6afe = '(' + _0x53c8a5 + ')';
          }
          if (_0x2e0ed9) {
            _0x2e0ed9 = false;
            if (_0x5f6afe.includes('.') && !_0x5f6afe.includes('(')) {
              var _0x26e578 = _0x5f6afe.split('.');
              _0x49a720 = _0x26e578[0x0] + '.';
              _0x5f6afe = _0x26e578[0x1];
              continue;
            }
            _0x49a720 = _0x5f6afe;
          } else {
            _0x37338f = _0x37338f ? _0x37338f += _0x5f6afe : _0x5f6afe;
          }
          _0x5f6afe = _0x97c6b1();
        }
        var _0x20f6d8 = _0x37338f ? _0x49a720.concat(_0x37338f) : _0x49a720;
        var _0x416b7a = _0x175a72(_0x39bbd4, _0x20f6d8);
        _0x37338f = _0x37338f && _0x37338f[0x0] === '.' ? _0x37338f.slice(0x1) : _0x37338f;
        _0x49a720 = _0x49a720 && _0x49a720[_0x49a720.length - 0x1] === '.' ? _0x49a720.slice(0x0, -0x1) : _0x49a720;
        _0x42739c(_0x39bbd4, _0x49a720, _0x416b7a, _0x37338f);
      }
      function _0x175a72(_0x57b86a, _0x8e85) {
        if (_0x25d8b9('{', true)) {
          var _0x48a86b = {};
          while (!_0x25d8b9('}', true)) {
            if (!_0x29311f.test(_0x55ee9e = _0x97c6b1())) {
              throw _0x383e94(_0x55ee9e, "name");
            }
            if (_0x55ee9e === null) {
              throw _0x383e94(_0x55ee9e, "end of input");
            }
            var _0x13fef7;
            var _0x204b1e = _0x55ee9e;
            _0x25d8b9(':', true);
            if (_0x3dd54b() === '{') {
              _0x13fef7 = _0x175a72(_0x57b86a, _0x8e85 + '.' + _0x55ee9e);
            } else {
              if (_0x3dd54b() === '[') {
                _0x13fef7 = [];
                var _0x15bc0b;
                if (_0x25d8b9('[', true)) {
                  do {
                    _0x15bc0b = _0x4d9a25(true);
                    _0x13fef7.push(_0x15bc0b);
                  } while (_0x25d8b9(',', true));
                  _0x25d8b9(']');
                  if (typeof _0x15bc0b < 'u') {
                    _0x4fa053(_0x57b86a, _0x8e85 + '.' + _0x55ee9e, _0x15bc0b);
                  }
                }
              } else {
                _0x13fef7 = _0x4d9a25(true);
                _0x4fa053(_0x57b86a, _0x8e85 + '.' + _0x55ee9e, _0x13fef7);
              }
            }
            var _0x4ea0fe = _0x48a86b[_0x204b1e];
            if (_0x4ea0fe) {
              _0x13fef7 = [].concat(_0x4ea0fe).concat(_0x13fef7);
            }
            _0x48a86b[_0x204b1e] = _0x13fef7;
            _0x25d8b9(',', true);
            _0x25d8b9(';', true);
          }
          return _0x48a86b;
        }
        var _0x4729d6 = _0x4d9a25(true);
        _0x4fa053(_0x57b86a, _0x8e85, _0x4729d6);
        return _0x4729d6;
      }
      function _0x4fa053(_0x281f76, _0x428627, _0x391775) {
        if (_0x53a00e === _0x281f76 && /^features\./.test(_0x428627)) {
          _0x518deb[_0x428627] = _0x391775;
          return;
        }
        if (_0x281f76.setOption) {
          _0x281f76.setOption(_0x428627, _0x391775);
        }
      }
      function _0x42739c(_0x9eda43, _0x53ca68, _0x47412c, _0x14320c) {
        if (_0x9eda43.setParsedOption) {
          _0x9eda43.setParsedOption(_0x53ca68, _0x47412c, _0x14320c);
        }
      }
      function _0x3f3fa4(_0x3c0832) {
        if (_0x25d8b9('[', true)) {
          do {
            _0x52d8ac(_0x3c0832, "option");
          } while (_0x25d8b9(',', true));
          _0x25d8b9(']');
        }
        return _0x3c0832;
      }
      function _0x399c9d(_0x129208, _0x2ef1dc) {
        if (!_0x29311f.test(_0x2ef1dc = _0x97c6b1())) {
          throw _0x383e94(_0x2ef1dc, "service name");
        }
        var _0x134e57 = new _0x312719(_0x2ef1dc);
        _0x1f409e(_0x134e57, function (_0x4ba2d1) {
          if (_0x245046(_0x134e57, _0x4ba2d1)) {
            return;
          }
          if (_0x4ba2d1 === "rpc") {
            _0xa34f25(_0x134e57, _0x4ba2d1);
          } else {
            throw _0x383e94(_0x4ba2d1);
          }
        });
        _0x129208.add(_0x134e57);
        if (_0x129208 === _0x53a00e) {
          _0x356031.push(_0x134e57);
        }
      }
      function _0xa34f25(_0x2b2256, _0x27ee84) {
        var _0x4da63a = _0x120556();
        var _0x19d13d = _0x27ee84;
        if (!_0x29311f.test(_0x27ee84 = _0x97c6b1())) {
          throw _0x383e94(_0x27ee84, "name");
        }
        var _0x2b99e1 = _0x27ee84;
        var _0x2fd179;
        var _0x2d6fba;
        var _0x9e9305;
        var _0x6b97b8;
        _0x25d8b9('(');
        if (_0x25d8b9('stream', true)) {
          _0x2d6fba = true;
        }
        if (!_0x49e45a.test(_0x27ee84 = _0x97c6b1())) {
          throw _0x383e94(_0x27ee84);
        }
        _0x2fd179 = _0x27ee84;
        _0x25d8b9(')');
        _0x25d8b9("returns");
        _0x25d8b9('(');
        if (_0x25d8b9("stream", true)) {
          _0x6b97b8 = true;
        }
        if (!_0x49e45a.test(_0x27ee84 = _0x97c6b1())) {
          throw _0x383e94(_0x27ee84);
        }
        _0x9e9305 = _0x27ee84;
        _0x25d8b9(')');
        var _0x1e20a1 = new _0x329e32(_0x2b99e1, _0x19d13d, _0x2fd179, _0x9e9305, _0x2d6fba, _0x6b97b8);
        _0x1e20a1.comment = _0x4da63a;
        _0x1f409e(_0x1e20a1, function (_0xcc68e3) {
          if (_0xcc68e3 === "option") {
            _0x52d8ac(_0x1e20a1, _0xcc68e3);
            _0x25d8b9(';');
          } else {
            throw _0x383e94(_0xcc68e3);
          }
        });
        _0x2b2256.add(_0x1e20a1);
      }
      function _0x338565(_0x76f311, _0x2873ab) {
        if (!_0x49e45a.test(_0x2873ab = _0x97c6b1())) {
          throw _0x383e94(_0x2873ab, "reference");
        }
        var _0x1861ab = _0x2873ab;
        _0x1f409e(null, function (_0x5d9b9b) {
          switch (_0x5d9b9b) {
            case "required":
            case "repeated":
              _0x324670(_0x76f311, _0x5d9b9b, _0x1861ab);
              break;
            case "optional":
              if (_0x1809ea === "proto3") {
                _0x324670(_0x76f311, 'proto3_optional', _0x1861ab);
              } else {
                _0x324670(_0x76f311, "optional", _0x1861ab);
              }
              break;
            default:
              if (_0x1809ea === 'proto2' || !_0x49e45a.test(_0x5d9b9b)) {
                throw _0x383e94(_0x5d9b9b);
              }
              _0x1bf768(_0x5d9b9b);
              _0x324670(_0x76f311, 'optional', _0x1861ab);
              break;
          }
        });
      }
      var _0x55ee9e;
      while ((_0x55ee9e = _0x97c6b1()) !== null) {
        switch (_0x55ee9e) {
          case "package":
            if (!_0x540ca6) {
              throw _0x383e94(_0x55ee9e);
            }
            _0x2d72f2();
            break;
          case "import":
            if (!_0x540ca6) {
              throw _0x383e94(_0x55ee9e);
            }
            _0x261360();
            break;
          case 'syntax':
            if (!_0x540ca6) {
              throw _0x383e94(_0x55ee9e);
            }
            _0x467f35();
            break;
          case 'edition':
            if (!_0x540ca6) {
              throw _0x383e94(_0x55ee9e);
            }
            _0x4885fa();
            break;
          case "option":
            _0x52d8ac(_0x53a00e, _0x55ee9e);
            _0x25d8b9(';', true);
            break;
          default:
            if (_0x245046(_0x53a00e, _0x55ee9e)) {
              _0x540ca6 = false;
              continue;
            }
            throw _0x383e94(_0x55ee9e);
        }
      }
      _0x2ac445();
      _0x380689.filename = null;
      return {
        'package': _0x4aac37,
        'imports': _0x3f42ca,
        'weakImports': _0x27c275,
        'root': _0x12c0fc
      };
    }
  });
  var hc = y((_0x3f5a60, _0x47968c) => {
    _0x47968c.exports = _0xfbe645;
    var _0x2f1255 = /\/|\./;
    function _0xfbe645(_0x17e36e, _0xb6b663) {
      if (!_0x2f1255.test(_0x17e36e)) {
        _0x17e36e = "google/protobuf/" + _0x17e36e + ".proto";
        _0xb6b663 = {
          'nested': {
            'google': {
              'nested': {
                'protobuf': {
                  'nested': _0xb6b663
                }
              }
            }
          }
        };
      }
      _0xfbe645[_0x17e36e] = _0xb6b663;
    }
    _0xfbe645("any", {
      'Any': {
        'fields': {
          'type_url': {
            'type': 'string',
            'id': 0x1
          },
          'value': {
            'type': 'bytes',
            'id': 0x2
          }
        }
      }
    });
    var _0x1f2d31;
    _0xfbe645("duration", {
      'Duration': _0x1f2d31 = {
        'fields': {
          'seconds': {
            'type': "int64",
            'id': 0x1
          },
          'nanos': {
            'type': "int32",
            'id': 0x2
          }
        }
      }
    });
    _0xfbe645("timestamp", {
      'Timestamp': _0x1f2d31
    });
    _0xfbe645('empty', {
      'Empty': {
        'fields': {}
      }
    });
    _0xfbe645("struct", {
      'Struct': {
        'fields': {
          'fields': {
            'keyType': "string",
            'type': "Value",
            'id': 0x1
          }
        }
      },
      'Value': {
        'oneofs': {
          'kind': {
            'oneof': ["nullValue", "numberValue", "stringValue", "boolValue", "structValue", "listValue"]
          }
        },
        'fields': {
          'nullValue': {
            'type': "NullValue",
            'id': 0x1
          },
          'numberValue': {
            'type': "double",
            'id': 0x2
          },
          'stringValue': {
            'type': "string",
            'id': 0x3
          },
          'boolValue': {
            'type': "bool",
            'id': 0x4
          },
          'structValue': {
            'type': "Struct",
            'id': 0x5
          },
          'listValue': {
            'type': "ListValue",
            'id': 0x6
          }
        }
      },
      'NullValue': {
        'values': {
          'NULL_VALUE': 0x0
        }
      },
      'ListValue': {
        'fields': {
          'values': {
            'rule': "repeated",
            'type': "Value",
            'id': 0x1
          }
        }
      }
    });
    _0xfbe645('wrappers', {
      'DoubleValue': {
        'fields': {
          'value': {
            'type': 'double',
            'id': 0x1
          }
        }
      },
      'FloatValue': {
        'fields': {
          'value': {
            'type': "float",
            'id': 0x1
          }
        }
      },
      'Int64Value': {
        'fields': {
          'value': {
            'type': "int64",
            'id': 0x1
          }
        }
      },
      'UInt64Value': {
        'fields': {
          'value': {
            'type': "uint64",
            'id': 0x1
          }
        }
      },
      'Int32Value': {
        'fields': {
          'value': {
            'type': "int32",
            'id': 0x1
          }
        }
      },
      'UInt32Value': {
        'fields': {
          'value': {
            'type': 'uint32',
            'id': 0x1
          }
        }
      },
      'BoolValue': {
        'fields': {
          'value': {
            'type': "bool",
            'id': 0x1
          }
        }
      },
      'StringValue': {
        'fields': {
          'value': {
            'type': "string",
            'id': 0x1
          }
        }
      },
      'BytesValue': {
        'fields': {
          'value': {
            'type': "bytes",
            'id': 0x1
          }
        }
      }
    });
    _0xfbe645("field_mask", {
      'FieldMask': {
        'fields': {
          'paths': {
            'rule': "repeated",
            'type': "string",
            'id': 0x1
          }
        }
      }
    });
    _0xfbe645.get = function (_0x50068f) {
      return _0xfbe645[_0x50068f] || null;
    };
  });
  var P9 = y((_0x55622d, _0x58baa8) => {
    var _0x5793e8 = _0x58baa8.exports = Jc();
    _0x5793e8.build = 'full';
    _0x5793e8.tokenize = jL();
    _0x5793e8.parse = Ec();
    _0x5793e8.common = hc();
    _0x5793e8.Root._configure(_0x5793e8.Type, _0x5793e8.parse, _0x5793e8.common);
  });
  var nL = y((_0x4d4dd5, _0x4c97da) => {
    _0x4c97da.exports = {
      'nested': {
        'google': {
          'nested': {
            'protobuf': {
              'options': {
                'go_package': "google.golang.org/protobuf/types/descriptorpb",
                'java_package': "com.google.protobuf",
                'java_outer_classname': "DescriptorProtos",
                'csharp_namespace': "Google.Protobuf.Reflection",
                'objc_class_prefix': "GPB",
                'cc_enable_arenas': true,
                'optimize_for': "SPEED"
              },
              'nested': {
                'FileDescriptorSet': {
                  'edition': "proto2",
                  'fields': {
                    'file': {
                      'rule': "repeated",
                      'type': "FileDescriptorProto",
                      'id': 0x1
                    }
                  },
                  'extensions': [[0x1ff2b600, 0x1ff2b600]]
                },
                'Edition': {
                  'edition': "proto2",
                  'values': {
                    'EDITION_UNKNOWN': 0x0,
                    'EDITION_LEGACY': 0x384,
                    'EDITION_PROTO2': 0x3e6,
                    'EDITION_PROTO3': 0x3e7,
                    'EDITION_2023': 0x3e8,
                    'EDITION_2024': 0x3e9,
                    'EDITION_1_TEST_ONLY': 0x1,
                    'EDITION_2_TEST_ONLY': 0x2,
                    'EDITION_99997_TEST_ONLY': 0x1869d,
                    'EDITION_99998_TEST_ONLY': 0x1869e,
                    'EDITION_99999_TEST_ONLY': 0x1869f,
                    'EDITION_MAX': 0x7fffffff
                  }
                },
                'FileDescriptorProto': {
                  'edition': "proto2",
                  'fields': {
                    'name': {
                      'type': "string",
                      'id': 0x1
                    },
                    'package': {
                      'type': "string",
                      'id': 0x2
                    },
                    'dependency': {
                      'rule': "repeated",
                      'type': "string",
                      'id': 0x3
                    },
                    'publicDependency': {
                      'rule': 'repeated',
                      'type': 'int32',
                      'id': 0xa
                    },
                    'weakDependency': {
                      'rule': "repeated",
                      'type': "int32",
                      'id': 0xb
                    },
                    'optionDependency': {
                      'rule': "repeated",
                      'type': "string",
                      'id': 0xf
                    },
                    'messageType': {
                      'rule': "repeated",
                      'type': "DescriptorProto",
                      'id': 0x4
                    },
                    'enumType': {
                      'rule': 'repeated',
                      'type': "EnumDescriptorProto",
                      'id': 0x5
                    },
                    'service': {
                      'rule': "repeated",
                      'type': 'ServiceDescriptorProto',
                      'id': 0x6
                    },
                    'extension': {
                      'rule': 'repeated',
                      'type': "FieldDescriptorProto",
                      'id': 0x7
                    },
                    'options': {
                      'type': 'FileOptions',
                      'id': 0x8
                    },
                    'sourceCodeInfo': {
                      'type': "SourceCodeInfo",
                      'id': 0x9
                    },
                    'syntax': {
                      'type': "string",
                      'id': 0xc
                    },
                    'edition': {
                      'type': "Edition",
                      'id': 0xe
                    }
                  }
                },
                'DescriptorProto': {
                  'edition': "proto2",
                  'fields': {
                    'name': {
                      'type': "string",
                      'id': 0x1
                    },
                    'field': {
                      'rule': 'repeated',
                      'type': "FieldDescriptorProto",
                      'id': 0x2
                    },
                    'extension': {
                      'rule': 'repeated',
                      'type': 'FieldDescriptorProto',
                      'id': 0x6
                    },
                    'nestedType': {
                      'rule': "repeated",
                      'type': "DescriptorProto",
                      'id': 0x3
                    },
                    'enumType': {
                      'rule': "repeated",
                      'type': "EnumDescriptorProto",
                      'id': 0x4
                    },
                    'extensionRange': {
                      'rule': "repeated",
                      'type': "ExtensionRange",
                      'id': 0x5
                    },
                    'oneofDecl': {
                      'rule': "repeated",
                      'type': "OneofDescriptorProto",
                      'id': 0x8
                    },
                    'options': {
                      'type': "MessageOptions",
                      'id': 0x7
                    },
                    'reservedRange': {
                      'rule': 'repeated',
                      'type': "ReservedRange",
                      'id': 0x9
                    },
                    'reservedName': {
                      'rule': "repeated",
                      'type': 'string',
                      'id': 0xa
                    },
                    'visibility': {
                      'type': "SymbolVisibility",
                      'id': 0xb
                    }
                  },
                  'nested': {
                    'ExtensionRange': {
                      'fields': {
                        'start': {
                          'type': 'int32',
                          'id': 0x1
                        },
                        'end': {
                          'type': "int32",
                          'id': 0x2
                        },
                        'options': {
                          'type': "ExtensionRangeOptions",
                          'id': 0x3
                        }
                      }
                    },
                    'ReservedRange': {
                      'fields': {
                        'start': {
                          'type': "int32",
                          'id': 0x1
                        },
                        'end': {
                          'type': 'int32',
                          'id': 0x2
                        }
                      }
                    }
                  }
                },
                'ExtensionRangeOptions': {
                  'edition': "proto2",
                  'fields': {
                    'uninterpretedOption': {
                      'rule': "repeated",
                      'type': "UninterpretedOption",
                      'id': 0x3e7
                    },
                    'declaration': {
                      'rule': "repeated",
                      'type': "Declaration",
                      'id': 0x2,
                      'options': {
                        'retention': "RETENTION_SOURCE"
                      }
                    },
                    'features': {
                      'type': "FeatureSet",
                      'id': 0x32
                    },
                    'verification': {
                      'type': "VerificationState",
                      'id': 0x3,
                      'options': {
                        'default': "UNVERIFIED",
                        'retention': 'RETENTION_SOURCE'
                      }
                    }
                  },
                  'extensions': [[0x3e8, 0x1fffffff]],
                  'nested': {
                    'Declaration': {
                      'fields': {
                        'number': {
                          'type': "int32",
                          'id': 0x1
                        },
                        'fullName': {
                          'type': "string",
                          'id': 0x2
                        },
                        'type': {
                          'type': 'string',
                          'id': 0x3
                        },
                        'reserved': {
                          'type': "bool",
                          'id': 0x5
                        },
                        'repeated': {
                          'type': "bool",
                          'id': 0x6
                        }
                      },
                      'reserved': [[0x4, 0x4]]
                    },
                    'VerificationState': {
                      'values': {
                        'DECLARATION': 0x0,
                        'UNVERIFIED': 0x1
                      }
                    }
                  }
                },
                'FieldDescriptorProto': {
                  'edition': 'proto2',
                  'fields': {
                    'name': {
                      'type': "string",
                      'id': 0x1
                    },
                    'number': {
                      'type': 'int32',
                      'id': 0x3
                    },
                    'label': {
                      'type': "Label",
                      'id': 0x4
                    },
                    'type': {
                      'type': 'Type',
                      'id': 0x5
                    },
                    'typeName': {
                      'type': "string",
                      'id': 0x6
                    },
                    'extendee': {
                      'type': 'string',
                      'id': 0x2
                    },
                    'defaultValue': {
                      'type': 'string',
                      'id': 0x7
                    },
                    'oneofIndex': {
                      'type': "int32",
                      'id': 0x9
                    },
                    'jsonName': {
                      'type': "string",
                      'id': 0xa
                    },
                    'options': {
                      'type': "FieldOptions",
                      'id': 0x8
                    },
                    'proto3Optional': {
                      'type': "bool",
                      'id': 0x11
                    }
                  },
                  'nested': {
                    'Type': {
                      'values': {
                        'TYPE_DOUBLE': 0x1,
                        'TYPE_FLOAT': 0x2,
                        'TYPE_INT64': 0x3,
                        'TYPE_UINT64': 0x4,
                        'TYPE_INT32': 0x5,
                        'TYPE_FIXED64': 0x6,
                        'TYPE_FIXED32': 0x7,
                        'TYPE_BOOL': 0x8,
                        'TYPE_STRING': 0x9,
                        'TYPE_GROUP': 0xa,
                        'TYPE_MESSAGE': 0xb,
                        'TYPE_BYTES': 0xc,
                        'TYPE_UINT32': 0xd,
                        'TYPE_ENUM': 0xe,
                        'TYPE_SFIXED32': 0xf,
                        'TYPE_SFIXED64': 0x10,
                        'TYPE_SINT32': 0x11,
                        'TYPE_SINT64': 0x12
                      }
                    },
                    'Label': {
                      'values': {
                        'LABEL_OPTIONAL': 0x1,
                        'LABEL_REPEATED': 0x3,
                        'LABEL_REQUIRED': 0x2
                      }
                    }
                  }
                },
                'OneofDescriptorProto': {
                  'edition': "proto2",
                  'fields': {
                    'name': {
                      'type': "string",
                      'id': 0x1
                    },
                    'options': {
                      'type': "OneofOptions",
                      'id': 0x2
                    }
                  }
                },
                'EnumDescriptorProto': {
                  'edition': 'proto2',
                  'fields': {
                    'name': {
                      'type': 'string',
                      'id': 0x1
                    },
                    'value': {
                      'rule': "repeated",
                      'type': "EnumValueDescriptorProto",
                      'id': 0x2
                    },
                    'options': {
                      'type': "EnumOptions",
                      'id': 0x3
                    },
                    'reservedRange': {
                      'rule': "repeated",
                      'type': 'EnumReservedRange',
                      'id': 0x4
                    },
                    'reservedName': {
                      'rule': "repeated",
                      'type': "string",
                      'id': 0x5
                    },
                    'visibility': {
                      'type': "SymbolVisibility",
                      'id': 0x6
                    }
                  },
                  'nested': {
                    'EnumReservedRange': {
                      'fields': {
                        'start': {
                          'type': "int32",
                          'id': 0x1
                        },
                        'end': {
                          'type': 'int32',
                          'id': 0x2
                        }
                      }
                    }
                  }
                },
                'EnumValueDescriptorProto': {
                  'edition': "proto2",
                  'fields': {
                    'name': {
                      'type': "string",
                      'id': 0x1
                    },
                    'number': {
                      'type': "int32",
                      'id': 0x2
                    },
                    'options': {
                      'type': "EnumValueOptions",
                      'id': 0x3
                    }
                  }
                },
                'ServiceDescriptorProto': {
                  'edition': "proto2",
                  'fields': {
                    'name': {
                      'type': "string",
                      'id': 0x1
                    },
                    'method': {
                      'rule': "repeated",
                      'type': "MethodDescriptorProto",
                      'id': 0x2
                    },
                    'options': {
                      'type': "ServiceOptions",
                      'id': 0x3
                    }
                  }
                },
                'MethodDescriptorProto': {
                  'edition': "proto2",
                  'fields': {
                    'name': {
                      'type': "string",
                      'id': 0x1
                    },
                    'inputType': {
                      'type': "string",
                      'id': 0x2
                    },
                    'outputType': {
                      'type': "string",
                      'id': 0x3
                    },
                    'options': {
                      'type': 'MethodOptions',
                      'id': 0x4
                    },
                    'clientStreaming': {
                      'type': "bool",
                      'id': 0x5
                    },
                    'serverStreaming': {
                      'type': "bool",
                      'id': 0x6
                    }
                  }
                },
                'FileOptions': {
                  'edition': 'proto2',
                  'fields': {
                    'javaPackage': {
                      'type': "string",
                      'id': 0x1
                    },
                    'javaOuterClassname': {
                      'type': 'string',
                      'id': 0x8
                    },
                    'javaMultipleFiles': {
                      'type': 'bool',
                      'id': 0xa
                    },
                    'javaGenerateEqualsAndHash': {
                      'type': "bool",
                      'id': 0x14,
                      'options': {
                        'deprecated': true
                      }
                    },
                    'javaStringCheckUtf8': {
                      'type': "bool",
                      'id': 0x1b
                    },
                    'optimizeFor': {
                      'type': "OptimizeMode",
                      'id': 0x9,
                      'options': {
                        'default': "SPEED"
                      }
                    },
                    'goPackage': {
                      'type': 'string',
                      'id': 0xb
                    },
                    'ccGenericServices': {
                      'type': 'bool',
                      'id': 0x10
                    },
                    'javaGenericServices': {
                      'type': "bool",
                      'id': 0x11
                    },
                    'pyGenericServices': {
                      'type': "bool",
                      'id': 0x12
                    },
                    'deprecated': {
                      'type': "bool",
                      'id': 0x17
                    },
                    'ccEnableArenas': {
                      'type': "bool",
                      'id': 0x1f,
                      'options': {
                        'default': true
                      }
                    },
                    'objcClassPrefix': {
                      'type': "string",
                      'id': 0x24
                    },
                    'csharpNamespace': {
                      'type': "string",
                      'id': 0x25
                    },
                    'swiftPrefix': {
                      'type': "string",
                      'id': 0x27
                    },
                    'phpClassPrefix': {
                      'type': 'string',
                      'id': 0x28
                    },
                    'phpNamespace': {
                      'type': "string",
                      'id': 0x29
                    },
                    'phpMetadataNamespace': {
                      'type': "string",
                      'id': 0x2c
                    },
                    'rubyPackage': {
                      'type': "string",
                      'id': 0x2d
                    },
                    'features': {
                      'type': "FeatureSet",
                      'id': 0x32
                    },
                    'uninterpretedOption': {
                      'rule': "repeated",
                      'type': "UninterpretedOption",
                      'id': 0x3e7
                    }
                  },
                  'extensions': [[0x3e8, 0x1fffffff]],
                  'reserved': [[0x2a, 0x2a], [0x26, 0x26], "php_generic_services"],
                  'nested': {
                    'OptimizeMode': {
                      'values': {
                        'SPEED': 0x1,
                        'CODE_SIZE': 0x2,
                        'LITE_RUNTIME': 0x3
                      }
                    }
                  }
                },
                'MessageOptions': {
                  'edition': "proto2",
                  'fields': {
                    'messageSetWireFormat': {
                      'type': "bool",
                      'id': 0x1
                    },
                    'noStandardDescriptorAccessor': {
                      'type': 'bool',
                      'id': 0x2
                    },
                    'deprecated': {
                      'type': 'bool',
                      'id': 0x3
                    },
                    'mapEntry': {
                      'type': "bool",
                      'id': 0x7
                    },
                    'deprecatedLegacyJsonFieldConflicts': {
                      'type': "bool",
                      'id': 0xb,
                      'options': {
                        'deprecated': true
                      }
                    },
                    'features': {
                      'type': "FeatureSet",
                      'id': 0xc
                    },
                    'uninterpretedOption': {
                      'rule': "repeated",
                      'type': "UninterpretedOption",
                      'id': 0x3e7
                    }
                  },
                  'extensions': [[0x3e8, 0x1fffffff]],
                  'reserved': [[0x4, 0x4], [0x5, 0x5], [0x6, 0x6], [0x8, 0x8], [0x9, 0x9]]
                },
                'FieldOptions': {
                  'edition': "proto2",
                  'fields': {
                    'ctype': {
                      'type': 'CType',
                      'id': 0x1,
                      'options': {
                        'default': "STRING"
                      }
                    },
                    'packed': {
                      'type': 'bool',
                      'id': 0x2
                    },
                    'jstype': {
                      'type': "JSType",
                      'id': 0x6,
                      'options': {
                        'default': "JS_NORMAL"
                      }
                    },
                    'lazy': {
                      'type': "bool",
                      'id': 0x5
                    },
                    'unverifiedLazy': {
                      'type': 'bool',
                      'id': 0xf
                    },
                    'deprecated': {
                      'type': "bool",
                      'id': 0x3
                    },
                    'weak': {
                      'type': "bool",
                      'id': 0xa,
                      'options': {
                        'deprecated': true
                      }
                    },
                    'debugRedact': {
                      'type': "bool",
                      'id': 0x10
                    },
                    'retention': {
                      'type': "OptionRetention",
                      'id': 0x11
                    },
                    'targets': {
                      'rule': "repeated",
                      'type': 'OptionTargetType',
                      'id': 0x13
                    },
                    'editionDefaults': {
                      'rule': 'repeated',
                      'type': "EditionDefault",
                      'id': 0x14
                    },
                    'features': {
                      'type': "FeatureSet",
                      'id': 0x15
                    },
                    'featureSupport': {
                      'type': "FeatureSupport",
                      'id': 0x16
                    },
                    'uninterpretedOption': {
                      'rule': "repeated",
                      'type': 'UninterpretedOption',
                      'id': 0x3e7
                    }
                  },
                  'extensions': [[0x3e8, 0x1fffffff]],
                  'reserved': [[0x4, 0x4], [0x12, 0x12]],
                  'nested': {
                    'CType': {
                      'values': {
                        'STRING': 0x0,
                        'CORD': 0x1,
                        'STRING_PIECE': 0x2
                      }
                    },
                    'JSType': {
                      'values': {
                        'JS_NORMAL': 0x0,
                        'JS_STRING': 0x1,
                        'JS_NUMBER': 0x2
                      }
                    },
                    'OptionRetention': {
                      'values': {
                        'RETENTION_UNKNOWN': 0x0,
                        'RETENTION_RUNTIME': 0x1,
                        'RETENTION_SOURCE': 0x2
                      }
                    },
                    'OptionTargetType': {
                      'values': {
                        'TARGET_TYPE_UNKNOWN': 0x0,
                        'TARGET_TYPE_FILE': 0x1,
                        'TARGET_TYPE_EXTENSION_RANGE': 0x2,
                        'TARGET_TYPE_MESSAGE': 0x3,
                        'TARGET_TYPE_FIELD': 0x4,
                        'TARGET_TYPE_ONEOF': 0x5,
                        'TARGET_TYPE_ENUM': 0x6,
                        'TARGET_TYPE_ENUM_ENTRY': 0x7,
                        'TARGET_TYPE_SERVICE': 0x8,
                        'TARGET_TYPE_METHOD': 0x9
                      }
                    },
                    'EditionDefault': {
                      'fields': {
                        'edition': {
                          'type': "Edition",
                          'id': 0x3
                        },
                        'value': {
                          'type': 'string',
                          'id': 0x2
                        }
                      }
                    },
                    'FeatureSupport': {
                      'fields': {
                        'editionIntroduced': {
                          'type': 'Edition',
                          'id': 0x1
                        },
                        'editionDeprecated': {
                          'type': "Edition",
                          'id': 0x2
                        },
                        'deprecationWarning': {
                          'type': "string",
                          'id': 0x3
                        },
                        'editionRemoved': {
                          'type': "Edition",
                          'id': 0x4
                        }
                      }
                    }
                  }
                },
                'OneofOptions': {
                  'edition': "proto2",
                  'fields': {
                    'features': {
                      'type': 'FeatureSet',
                      'id': 0x1
                    },
                    'uninterpretedOption': {
                      'rule': 'repeated',
                      'type': "UninterpretedOption",
                      'id': 0x3e7
                    }
                  },
                  'extensions': [[0x3e8, 0x1fffffff]]
                },
                'EnumOptions': {
                  'edition': "proto2",
                  'fields': {
                    'allowAlias': {
                      'type': 'bool',
                      'id': 0x2
                    },
                    'deprecated': {
                      'type': "bool",
                      'id': 0x3
                    },
                    'deprecatedLegacyJsonFieldConflicts': {
                      'type': "bool",
                      'id': 0x6,
                      'options': {
                        'deprecated': true
                      }
                    },
                    'features': {
                      'type': "FeatureSet",
                      'id': 0x7
                    },
                    'uninterpretedOption': {
                      'rule': "repeated",
                      'type': "UninterpretedOption",
                      'id': 0x3e7
                    }
                  },
                  'extensions': [[0x3e8, 0x1fffffff]],
                  'reserved': [[0x5, 0x5]]
                },
                'EnumValueOptions': {
                  'edition': 'proto2',
                  'fields': {
                    'deprecated': {
                      'type': "bool",
                      'id': 0x1
                    },
                    'features': {
                      'type': 'FeatureSet',
                      'id': 0x2
                    },
                    'debugRedact': {
                      'type': "bool",
                      'id': 0x3
                    },
                    'featureSupport': {
                      'type': 'FieldOptions.FeatureSupport',
                      'id': 0x4
                    },
                    'uninterpretedOption': {
                      'rule': "repeated",
                      'type': "UninterpretedOption",
                      'id': 0x3e7
                    }
                  },
                  'extensions': [[0x3e8, 0x1fffffff]]
                },
                'ServiceOptions': {
                  'edition': "proto2",
                  'fields': {
                    'features': {
                      'type': "FeatureSet",
                      'id': 0x22
                    },
                    'deprecated': {
                      'type': "bool",
                      'id': 0x21
                    },
                    'uninterpretedOption': {
                      'rule': 'repeated',
                      'type': "UninterpretedOption",
                      'id': 0x3e7
                    }
                  },
                  'extensions': [[0x3e8, 0x1fffffff]]
                },
                'MethodOptions': {
                  'edition': "proto2",
                  'fields': {
                    'deprecated': {
                      'type': "bool",
                      'id': 0x21
                    },
                    'idempotencyLevel': {
                      'type': 'IdempotencyLevel',
                      'id': 0x22,
                      'options': {
                        'default': "IDEMPOTENCY_UNKNOWN"
                      }
                    },
                    'features': {
                      'type': "FeatureSet",
                      'id': 0x23
                    },
                    'uninterpretedOption': {
                      'rule': "repeated",
                      'type': 'UninterpretedOption',
                      'id': 0x3e7
                    }
                  },
                  'extensions': [[0x3e8, 0x1fffffff]],
                  'nested': {
                    'IdempotencyLevel': {
                      'values': {
                        'IDEMPOTENCY_UNKNOWN': 0x0,
                        'NO_SIDE_EFFECTS': 0x1,
                        'IDEMPOTENT': 0x2
                      }
                    }
                  }
                },
                'UninterpretedOption': {
                  'edition': "proto2",
                  'fields': {
                    'name': {
                      'rule': "repeated",
                      'type': "NamePart",
                      'id': 0x2
                    },
                    'identifierValue': {
                      'type': "string",
                      'id': 0x3
                    },
                    'positiveIntValue': {
                      'type': "uint64",
                      'id': 0x4
                    },
                    'negativeIntValue': {
                      'type': "int64",
                      'id': 0x5
                    },
                    'doubleValue': {
                      'type': "double",
                      'id': 0x6
                    },
                    'stringValue': {
                      'type': "bytes",
                      'id': 0x7
                    },
                    'aggregateValue': {
                      'type': "string",
                      'id': 0x8
                    }
                  },
                  'nested': {
                    'NamePart': {
                      'fields': {
                        'namePart': {
                          'rule': "required",
                          'type': 'string',
                          'id': 0x1
                        },
                        'isExtension': {
                          'rule': 'required',
                          'type': "bool",
                          'id': 0x2
                        }
                      }
                    }
                  }
                },
                'FeatureSet': {
                  'edition': "proto2",
                  'fields': {
                    'fieldPresence': {
                      'type': "FieldPresence",
                      'id': 0x1,
                      'options': {
                        'retention': "RETENTION_RUNTIME",
                        'targets': "TARGET_TYPE_FILE",
                        'feature_support.edition_introduced': "EDITION_2023",
                        'edition_defaults.edition': 'EDITION_2023',
                        'edition_defaults.value': 'EXPLICIT'
                      }
                    },
                    'enumType': {
                      'type': "EnumType",
                      'id': 0x2,
                      'options': {
                        'retention': "RETENTION_RUNTIME",
                        'targets': "TARGET_TYPE_FILE",
                        'feature_support.edition_introduced': "EDITION_2023",
                        'edition_defaults.edition': 'EDITION_PROTO3',
                        'edition_defaults.value': "OPEN"
                      }
                    },
                    'repeatedFieldEncoding': {
                      'type': "RepeatedFieldEncoding",
                      'id': 0x3,
                      'options': {
                        'retention': "RETENTION_RUNTIME",
                        'targets': "TARGET_TYPE_FILE",
                        'feature_support.edition_introduced': 'EDITION_2023',
                        'edition_defaults.edition': "EDITION_PROTO3",
                        'edition_defaults.value': "PACKED"
                      }
                    },
                    'utf8Validation': {
                      'type': "Utf8Validation",
                      'id': 0x4,
                      'options': {
                        'retention': 'RETENTION_RUNTIME',
                        'targets': "TARGET_TYPE_FILE",
                        'feature_support.edition_introduced': 'EDITION_2023',
                        'edition_defaults.edition': "EDITION_PROTO3",
                        'edition_defaults.value': "VERIFY"
                      }
                    },
                    'messageEncoding': {
                      'type': "MessageEncoding",
                      'id': 0x5,
                      'options': {
                        'retention': 'RETENTION_RUNTIME',
                        'targets': "TARGET_TYPE_FILE",
                        'feature_support.edition_introduced': "EDITION_2023",
                        'edition_defaults.edition': 'EDITION_LEGACY',
                        'edition_defaults.value': 'LENGTH_PREFIXED'
                      }
                    },
                    'jsonFormat': {
                      'type': "JsonFormat",
                      'id': 0x6,
                      'options': {
                        'retention': "RETENTION_RUNTIME",
                        'targets': "TARGET_TYPE_FILE",
                        'feature_support.edition_introduced': "EDITION_2023",
                        'edition_defaults.edition': "EDITION_PROTO3",
                        'edition_defaults.value': "ALLOW"
                      }
                    },
                    'enforceNamingStyle': {
                      'type': "EnforceNamingStyle",
                      'id': 0x7,
                      'options': {
                        'retention': "RETENTION_SOURCE",
                        'targets': "TARGET_TYPE_METHOD",
                        'feature_support.edition_introduced': "EDITION_2024",
                        'edition_defaults.edition': "EDITION_2024",
                        'edition_defaults.value': "STYLE2024"
                      }
                    },
                    'defaultSymbolVisibility': {
                      'type': "VisibilityFeature.DefaultSymbolVisibility",
                      'id': 0x8,
                      'options': {
                        'retention': "RETENTION_SOURCE",
                        'targets': "TARGET_TYPE_FILE",
                        'feature_support.edition_introduced': "EDITION_2024",
                        'edition_defaults.edition': "EDITION_2024",
                        'edition_defaults.value': 'EXPORT_TOP_LEVEL'
                      }
                    }
                  },
                  'extensions': [[0x3e8, 0x270a], [0x270b, 0x270f], [0x2710, 0x2710]],
                  'reserved': [[0x3e7, 0x3e7]],
                  'nested': {
                    'FieldPresence': {
                      'values': {
                        'FIELD_PRESENCE_UNKNOWN': 0x0,
                        'EXPLICIT': 0x1,
                        'IMPLICIT': 0x2,
                        'LEGACY_REQUIRED': 0x3
                      }
                    },
                    'EnumType': {
                      'values': {
                        'ENUM_TYPE_UNKNOWN': 0x0,
                        'OPEN': 0x1,
                        'CLOSED': 0x2
                      }
                    },
                    'RepeatedFieldEncoding': {
                      'values': {
                        'REPEATED_FIELD_ENCODING_UNKNOWN': 0x0,
                        'PACKED': 0x1,
                        'EXPANDED': 0x2
                      }
                    },
                    'Utf8Validation': {
                      'values': {
                        'UTF8_VALIDATION_UNKNOWN': 0x0,
                        'VERIFY': 0x2,
                        'NONE': 0x3
                      }
                    },
                    'MessageEncoding': {
                      'values': {
                        'MESSAGE_ENCODING_UNKNOWN': 0x0,
                        'LENGTH_PREFIXED': 0x1,
                        'DELIMITED': 0x2
                      }
                    },
                    'JsonFormat': {
                      'values': {
                        'JSON_FORMAT_UNKNOWN': 0x0,
                        'ALLOW': 0x1,
                        'LEGACY_BEST_EFFORT': 0x2
                      }
                    },
                    'EnforceNamingStyle': {
                      'values': {
                        'ENFORCE_NAMING_STYLE_UNKNOWN': 0x0,
                        'STYLE2024': 0x1,
                        'STYLE_LEGACY': 0x2
                      }
                    },
                    'VisibilityFeature': {
                      'fields': {},
                      'reserved': [[0x1, 0x1fffffff]],
                      'nested': {
                        'DefaultSymbolVisibility': {
                          'values': {
                            'DEFAULT_SYMBOL_VISIBILITY_UNKNOWN': 0x0,
                            'EXPORT_ALL': 0x1,
                            'EXPORT_TOP_LEVEL': 0x2,
                            'LOCAL_ALL': 0x3,
                            'STRICT': 0x4
                          }
                        }
                      }
                    }
                  }
                },
                'FeatureSetDefaults': {
                  'edition': 'proto2',
                  'fields': {
                    'defaults': {
                      'rule': 'repeated',
                      'type': "FeatureSetEditionDefault",
                      'id': 0x1
                    },
                    'minimumEdition': {
                      'type': "Edition",
                      'id': 0x4
                    },
                    'maximumEdition': {
                      'type': "Edition",
                      'id': 0x5
                    }
                  },
                  'nested': {
                    'FeatureSetEditionDefault': {
                      'fields': {
                        'edition': {
                          'type': "Edition",
                          'id': 0x3
                        },
                        'overridableFeatures': {
                          'type': "FeatureSet",
                          'id': 0x4
                        },
                        'fixedFeatures': {
                          'type': "FeatureSet",
                          'id': 0x5
                        }
                      },
                      'reserved': [[0x1, 0x1], [0x2, 0x2], "features"]
                    }
                  }
                },
                'SourceCodeInfo': {
                  'edition': 'proto2',
                  'fields': {
                    'location': {
                      'rule': 'repeated',
                      'type': "Location",
                      'id': 0x1
                    }
                  },
                  'extensions': [[0x1ff2b600, 0x1ff2b600]],
                  'nested': {
                    'Location': {
                      'fields': {
                        'path': {
                          'rule': 'repeated',
                          'type': "int32",
                          'id': 0x1,
                          'options': {
                            'packed': true
                          }
                        },
                        'span': {
                          'rule': "repeated",
                          'type': 'int32',
                          'id': 0x2,
                          'options': {
                            'packed': true
                          }
                        },
                        'leadingComments': {
                          'type': "string",
                          'id': 0x3
                        },
                        'trailingComments': {
                          'type': "string",
                          'id': 0x4
                        },
                        'leadingDetachedComments': {
                          'rule': 'repeated',
                          'type': "string",
                          'id': 0x6
                        }
                      }
                    }
                  }
                },
                'GeneratedCodeInfo': {
                  'edition': "proto2",
                  'fields': {
                    'annotation': {
                      'rule': "repeated",
                      'type': "Annotation",
                      'id': 0x1
                    }
                  },
                  'nested': {
                    'Annotation': {
                      'fields': {
                        'path': {
                          'rule': 'repeated',
                          'type': "int32",
                          'id': 0x1,
                          'options': {
                            'packed': true
                          }
                        },
                        'sourceFile': {
                          'type': 'string',
                          'id': 0x2
                        },
                        'begin': {
                          'type': "int32",
                          'id': 0x3
                        },
                        'end': {
                          'type': "int32",
                          'id': 0x4
                        },
                        'semantic': {
                          'type': "Semantic",
                          'id': 0x5
                        }
                      },
                      'nested': {
                        'Semantic': {
                          'values': {
                            'NONE': 0x0,
                            'SET': 0x1,
                            'ALIAS': 0x2
                          }
                        }
                      }
                    }
                  }
                },
                'SymbolVisibility': {
                  'edition': "proto2",
                  'values': {
                    'VISIBILITY_UNSET': 0x0,
                    'VISIBILITY_LOCAL': 0x1,
                    'VISIBILITY_EXPORT': 0x2
                  }
                }
              }
            }
          }
        }
      }
    };
  });
  var Lc = y((_0x4bc08b, _0x4642f2) => {
    var _0xcaf3f8 = P9();
    _0x4642f2.exports = _0x4bc08b = _0xcaf3f8.descriptor = _0xcaf3f8.Root.fromJSON(nL()).lookup(".google.protobuf");
    var {
      Namespace: _0x430287,
      Root: _0x1adc2d,
      Enum: _0x8037c1,
      Type: _0x10f7be,
      Field: _0x2b86f0,
      MapField: _0xb7b8eb,
      OneOf: _0x24e387,
      Service: _0x58aa66,
      Method: _0x2ea05d
    } = _0xcaf3f8;
    _0x1adc2d.fromDescriptor = function (_0x19e508) {
      if (typeof _0x19e508.length === "number") {
        _0x19e508 = _0x4bc08b.FileDescriptorSet.decode(_0x19e508);
      }
      var _0x388c0b = new _0x1adc2d();
      if (_0x19e508.file) {
        var _0x4a689f;
        var _0x279d71;
        var _0x5ea5e7 = 0x0;
        for (var _0x249750; _0x5ea5e7 < _0x19e508.file.length; ++_0x5ea5e7) {
          _0x279d71 = _0x388c0b;
          if ((_0x4a689f = _0x19e508.file[_0x5ea5e7])["package"] && _0x4a689f["package"].length) {
            _0x279d71 = _0x388c0b.define(_0x4a689f["package"]);
          }
          var _0x234f99 = _0x447b40(_0x4a689f);
          if (_0x4a689f.name && _0x4a689f.name.length) {
            _0x388c0b.files.push(_0x279d71.filename = _0x4a689f.name);
          }
          if (_0x4a689f.messageType) {
            for (_0x249750 = 0x0; _0x249750 < _0x4a689f.messageType.length; ++_0x249750) {
              _0x279d71.add(_0x10f7be.fromDescriptor(_0x4a689f.messageType[_0x249750], _0x234f99));
            }
          }
          if (_0x4a689f.enumType) {
            for (_0x249750 = 0x0; _0x249750 < _0x4a689f.enumType.length; ++_0x249750) {
              _0x279d71.add(_0x8037c1.fromDescriptor(_0x4a689f.enumType[_0x249750], _0x234f99));
            }
          }
          if (_0x4a689f.extension) {
            for (_0x249750 = 0x0; _0x249750 < _0x4a689f.extension.length; ++_0x249750) {
              _0x279d71.add(_0x2b86f0.fromDescriptor(_0x4a689f.extension[_0x249750], _0x234f99));
            }
          }
          if (_0x4a689f.service) {
            for (_0x249750 = 0x0; _0x249750 < _0x4a689f.service.length; ++_0x249750) {
              _0x279d71.add(_0x58aa66.fromDescriptor(_0x4a689f.service[_0x249750], _0x234f99));
            }
          }
          var _0x2441b0 = _0x10bd90(_0x4a689f.options, _0x4bc08b.FileOptions);
          if (_0x2441b0) {
            var _0x528c64 = Object.keys(_0x2441b0);
            for (_0x249750 = 0x0; _0x249750 < _0x528c64.length; ++_0x249750) {
              _0x279d71.setOption(_0x528c64[_0x249750], _0x2441b0[_0x528c64[_0x249750]]);
            }
          }
        }
      }
      return _0x388c0b.resolveAll();
    };
    _0x1adc2d.prototype.toDescriptor = function (_0x3676b1) {
      var _0x55ad7b = _0x4bc08b.FileDescriptorSet.create();
      _0x12fc77(this, _0x55ad7b.file, _0x3676b1);
      return _0x55ad7b;
    };
    function _0x12fc77(_0x16f3b2, _0x9e0e4b, _0xbb72ec) {
      var _0x1b13f3 = _0x4bc08b.FileDescriptorProto.create({
        'name': _0x16f3b2.filename || (_0x16f3b2.fullName.substring(0x1).replace(/\./g, '_') || "root") + ".proto"
      });
      _0x95b63e(_0xbb72ec, _0x1b13f3);
      if (!(_0x16f3b2 instanceof _0x1adc2d)) {
        _0x1b13f3["package"] = _0x16f3b2.fullName.substring(0x1);
      }
      var _0x640f4b = 0x0;
      for (var _0x591391; _0x640f4b < _0x16f3b2.nestedArray.length; ++_0x640f4b) {
        if ((_0x591391 = _0x16f3b2._nestedArray[_0x640f4b]) instanceof _0x10f7be) {
          _0x1b13f3.messageType.push(_0x591391.toDescriptor(_0xbb72ec));
        } else {
          if (_0x591391 instanceof _0x8037c1) {
            _0x1b13f3.enumType.push(_0x591391.toDescriptor());
          } else {
            if (_0x591391 instanceof _0x2b86f0) {
              _0x1b13f3.extension.push(_0x591391.toDescriptor(_0xbb72ec));
            } else {
              if (_0x591391 instanceof _0x58aa66) {
                _0x1b13f3.service.push(_0x591391.toDescriptor());
              } else {
                if (_0x591391 instanceof _0x430287) {
                  _0x12fc77(_0x591391, _0x9e0e4b, _0xbb72ec);
                }
              }
            }
          }
        }
      }
      _0x1b13f3.options = _0x2f4db0(_0x16f3b2.options, _0x4bc08b.FileOptions);
      if (_0x1b13f3.messageType.length + _0x1b13f3.enumType.length + _0x1b13f3.extension.length + _0x1b13f3.service.length) {
        _0x9e0e4b.push(_0x1b13f3);
      }
    }
    var _0xe64201 = 0x0;
    _0x10f7be.fromDescriptor = function (_0x4fd909, _0x2995a3, _0x4eed20) {
      if (typeof _0x4fd909.length === "number") {
        _0x4fd909 = _0x4bc08b.DescriptorProto.decode(_0x4fd909);
      }
      var _0x5a6edb = new _0x10f7be(_0x4fd909.name.length ? _0x4fd909.name : "Type" + _0xe64201++, _0x10bd90(_0x4fd909.options, _0x4bc08b.MessageOptions));
      var _0x517bb8;
      if (!_0x4eed20) {
        _0x5a6edb._edition = _0x2995a3;
      }
      if (_0x4fd909.oneofDecl) {
        for (_0x517bb8 = 0x0; _0x517bb8 < _0x4fd909.oneofDecl.length; ++_0x517bb8) {
          _0x5a6edb.add(_0x24e387.fromDescriptor(_0x4fd909.oneofDecl[_0x517bb8]));
        }
      }
      if (_0x4fd909.field) {
        for (_0x517bb8 = 0x0; _0x517bb8 < _0x4fd909.field.length; ++_0x517bb8) {
          var _0x2658fb = _0x2b86f0.fromDescriptor(_0x4fd909.field[_0x517bb8], _0x2995a3, true);
          _0x5a6edb.add(_0x2658fb);
          if (_0x4fd909.field[_0x517bb8].hasOwnProperty("oneofIndex")) {
            _0x5a6edb.oneofsArray[_0x4fd909.field[_0x517bb8].oneofIndex].add(_0x2658fb);
          }
        }
      }
      if (_0x4fd909.extension) {
        for (_0x517bb8 = 0x0; _0x517bb8 < _0x4fd909.extension.length; ++_0x517bb8) {
          _0x5a6edb.add(_0x2b86f0.fromDescriptor(_0x4fd909.extension[_0x517bb8], _0x2995a3, true));
        }
      }
      if (_0x4fd909.nestedType) {
        for (_0x517bb8 = 0x0; _0x517bb8 < _0x4fd909.nestedType.length; ++_0x517bb8) {
          _0x5a6edb.add(_0x10f7be.fromDescriptor(_0x4fd909.nestedType[_0x517bb8], _0x2995a3, true));
          if (_0x4fd909.nestedType[_0x517bb8].options && _0x4fd909.nestedType[_0x517bb8].options.mapEntry) {
            _0x5a6edb.setOption('map_entry', true);
          }
        }
      }
      if (_0x4fd909.enumType) {
        for (_0x517bb8 = 0x0; _0x517bb8 < _0x4fd909.enumType.length; ++_0x517bb8) {
          _0x5a6edb.add(_0x8037c1.fromDescriptor(_0x4fd909.enumType[_0x517bb8], _0x2995a3, true));
        }
      }
      if (_0x4fd909.extensionRange && _0x4fd909.extensionRange.length) {
        _0x5a6edb.extensions = [];
        for (_0x517bb8 = 0x0; _0x517bb8 < _0x4fd909.extensionRange.length; ++_0x517bb8) {
          _0x5a6edb.extensions.push([_0x4fd909.extensionRange[_0x517bb8].start, _0x4fd909.extensionRange[_0x517bb8].end]);
        }
      }
      if (_0x4fd909.reservedRange && _0x4fd909.reservedRange.length || _0x4fd909.reservedName && _0x4fd909.reservedName.length) {
        _0x5a6edb.reserved = [];
        if (_0x4fd909.reservedRange) {
          for (_0x517bb8 = 0x0; _0x517bb8 < _0x4fd909.reservedRange.length; ++_0x517bb8) {
            _0x5a6edb.reserved.push([_0x4fd909.reservedRange[_0x517bb8].start, _0x4fd909.reservedRange[_0x517bb8].end]);
          }
        }
        if (_0x4fd909.reservedName) {
          for (_0x517bb8 = 0x0; _0x517bb8 < _0x4fd909.reservedName.length; ++_0x517bb8) {
            _0x5a6edb.reserved.push(_0x4fd909.reservedName[_0x517bb8]);
          }
        }
      }
      return _0x5a6edb;
    };
    _0x10f7be.prototype.toDescriptor = function (_0xc2f2ca) {
      var _0x5e162a = _0x4bc08b.DescriptorProto.create({
        'name': this.name
      });
      var _0xe4d696;
      for (_0xe4d696 = 0x0; _0xe4d696 < this.fieldsArray.length; ++_0xe4d696) {
        var _0x18130e;
        _0x5e162a.field.push(_0x18130e = this._fieldsArray[_0xe4d696].toDescriptor(_0xc2f2ca));
        if (this._fieldsArray[_0xe4d696] instanceof _0xb7b8eb) {
          var _0x1d8669 = _0x3b953f(this._fieldsArray[_0xe4d696].keyType, this._fieldsArray[_0xe4d696].resolvedKeyType, false);
          var _0x1a7150 = _0x3b953f(this._fieldsArray[_0xe4d696].type, this._fieldsArray[_0xe4d696].resolvedType, false);
          var _0x1603ee = _0x1a7150 === 0xb || _0x1a7150 === 0xe ? this._fieldsArray[_0xe4d696].resolvedType && _0x21b919(this.parent, this._fieldsArray[_0xe4d696].resolvedType) || this._fieldsArray[_0xe4d696].type : undefined;
          _0x5e162a.nestedType.push(_0x4bc08b.DescriptorProto.create({
            'name': _0x18130e.typeName,
            'field': [_0x4bc08b.FieldDescriptorProto.create({
              'name': "key",
              'number': 0x1,
              'label': 0x1,
              'type': _0x1d8669
            }), _0x4bc08b.FieldDescriptorProto.create({
              'name': "value",
              'number': 0x2,
              'label': 0x1,
              'type': _0x1a7150,
              'typeName': _0x1603ee
            })],
            'options': _0x4bc08b.MessageOptions.create({
              'mapEntry': true
            })
          }));
        }
      }
      for (_0xe4d696 = 0x0; _0xe4d696 < this.oneofsArray.length; ++_0xe4d696) {
        _0x5e162a.oneofDecl.push(this._oneofsArray[_0xe4d696].toDescriptor());
      }
      for (_0xe4d696 = 0x0; _0xe4d696 < this.nestedArray.length; ++_0xe4d696) {
        if (this._nestedArray[_0xe4d696] instanceof _0x2b86f0) {
          _0x5e162a.field.push(this._nestedArray[_0xe4d696].toDescriptor(_0xc2f2ca));
        } else {
          if (this._nestedArray[_0xe4d696] instanceof _0x10f7be) {
            _0x5e162a.nestedType.push(this._nestedArray[_0xe4d696].toDescriptor(_0xc2f2ca));
          } else {
            if (this._nestedArray[_0xe4d696] instanceof _0x8037c1) {
              _0x5e162a.enumType.push(this._nestedArray[_0xe4d696].toDescriptor());
            }
          }
        }
      }
      if (this.extensions) {
        for (_0xe4d696 = 0x0; _0xe4d696 < this.extensions.length; ++_0xe4d696) {
          _0x5e162a.extensionRange.push(_0x4bc08b.DescriptorProto.ExtensionRange.create({
            'start': this.extensions[_0xe4d696][0x0],
            'end': this.extensions[_0xe4d696][0x1]
          }));
        }
      }
      if (this.reserved) {
        for (_0xe4d696 = 0x0; _0xe4d696 < this.reserved.length; ++_0xe4d696) {
          if (typeof this.reserved[_0xe4d696] === "string") {
            _0x5e162a.reservedName.push(this.reserved[_0xe4d696]);
          } else {
            _0x5e162a.reservedRange.push(_0x4bc08b.DescriptorProto.ReservedRange.create({
              'start': this.reserved[_0xe4d696][0x0],
              'end': this.reserved[_0xe4d696][0x1]
            }));
          }
        }
      }
      _0x5e162a.options = _0x2f4db0(this.options, _0x4bc08b.MessageOptions);
      return _0x5e162a;
    };
    var _0x2ab6fa = /^(?![eE])[0-9]*(?:\.[0-9]*)?(?:[eE][+-]?[0-9]+)?$/;
    _0x2b86f0.fromDescriptor = function (_0xdd03d4, _0x33fac2, _0x3a9950) {
      if (typeof _0xdd03d4.length === 'number') {
        _0xdd03d4 = _0x4bc08b.DescriptorProto.decode(_0xdd03d4);
      }
      if (typeof _0xdd03d4.number !== "number") {
        throw Error("missing field id");
      }
      var _0x3cb95e;
      if (_0xdd03d4.typeName && _0xdd03d4.typeName.length) {
        _0x3cb95e = _0xdd03d4.typeName;
      } else {
        _0x3cb95e = _0x5ab3c0(_0xdd03d4.type);
      }
      var _0x2ca822;
      switch (_0xdd03d4.label) {
        case 0x1:
          _0x2ca822 = undefined;
          break;
        case 0x2:
          _0x2ca822 = "required";
          break;
        case 0x3:
          _0x2ca822 = "repeated";
          break;
        default:
          throw Error("illegal label: " + _0xdd03d4.label);
      }
      var _0x2cb368 = _0xdd03d4.extendee;
      if (_0xdd03d4.extendee !== undefined) {
        _0x2cb368 = _0x2cb368.length ? _0x2cb368 : undefined;
      }
      var _0x6d92c8 = new _0x2b86f0(_0xdd03d4.name.length ? _0xdd03d4.name : "field" + _0xdd03d4.number, _0xdd03d4.number, _0x3cb95e, _0x2ca822, _0x2cb368);
      if (!_0x3a9950) {
        _0x6d92c8._edition = _0x33fac2;
      }
      _0x6d92c8.options = _0x10bd90(_0xdd03d4.options, _0x4bc08b.FieldOptions);
      if (_0xdd03d4.proto3_optional) {
        _0x6d92c8.options.proto3_optional = true;
      }
      if (_0xdd03d4.defaultValue && _0xdd03d4.defaultValue.length) {
        var _0x523a5b = _0xdd03d4.defaultValue;
        switch (_0x523a5b) {
          case "true":
          case "TRUE":
            _0x523a5b = true;
            break;
          case "false":
          case 'FALSE':
            _0x523a5b = false;
            break;
          default:
            var _0x432bfa = _0x2ab6fa.exec(_0x523a5b);
            if (_0x432bfa) {
              _0x523a5b = parseInt(_0x523a5b);
            }
            break;
        }
        _0x6d92c8.setOption('default', _0x523a5b);
      }
      if (_0x475c12(_0xdd03d4.type)) {
        if (_0x33fac2 === "proto3") {
          if (_0xdd03d4.options && !_0xdd03d4.options.packed) {
            _0x6d92c8.setOption("packed", false);
          }
        } else {
          if ((!_0x33fac2 || _0x33fac2 === "proto2") && _0xdd03d4.options && _0xdd03d4.options.packed) {
            _0x6d92c8.setOption("packed", true);
          }
        }
      }
      return _0x6d92c8;
    };
    _0x2b86f0.prototype.toDescriptor = function (_0x2dda42) {
      var _0x1c283a = _0x4bc08b.FieldDescriptorProto.create({
        'name': this.name,
        'number': this.id
      });
      if (this.map) {
        _0x1c283a.type = 0xb;
        _0x1c283a.typeName = _0xcaf3f8.util.ucFirst(this.name);
        _0x1c283a.label = 0x3;
      } else {
        switch (_0x1c283a.type = _0x3b953f(this.type, this.resolve().resolvedType, this.delimited)) {
          case 0xa:
          case 0xb:
          case 0xe:
            _0x1c283a.typeName = this.resolvedType ? _0x21b919(this.parent, this.resolvedType) : this.type;
            break;
        }
        if (this.rule === "repeated") {
          _0x1c283a.label = 0x3;
        } else {
          if (this.required && _0x2dda42 === "proto2") {
            _0x1c283a.label = 0x2;
          } else {
            _0x1c283a.label = 0x1;
          }
        }
      }
      _0x1c283a.extendee = this.extensionField ? this.extensionField.parent.fullName : this.extend;
      if (this.partOf) {
        if ((_0x1c283a.oneofIndex = this.parent.oneofsArray.indexOf(this.partOf)) < 0x0) {
          throw Error("missing oneof");
        }
      }
      if (this.options) {
        _0x1c283a.options = _0x2f4db0(this.options, _0x4bc08b.FieldOptions);
        if (this.options["default"] != null) {
          _0x1c283a.defaultValue = String(this.options['default']);
        }
        if (this.options.proto3_optional) {
          _0x1c283a.proto3_optional = true;
        }
      }
      if (_0x2dda42 === "proto3") {
        if (!this.packed) {
          (_0x1c283a.options || (_0x1c283a.options = _0x4bc08b.FieldOptions.create())).packed = false;
        }
      } else {
        if ((!_0x2dda42 || _0x2dda42 === 'proto2') && this.packed) {
          (_0x1c283a.options || (_0x1c283a.options = _0x4bc08b.FieldOptions.create())).packed = true;
        }
      }
      return _0x1c283a;
    };
    var _0x5624ad = 0x0;
    _0x8037c1.fromDescriptor = function (_0x470ab3, _0x305e54, _0x37ef77) {
      if (typeof _0x470ab3.length === "number") {
        _0x470ab3 = _0x4bc08b.EnumDescriptorProto.decode(_0x470ab3);
      }
      var _0x5f3bf1 = {};
      if (_0x470ab3.value) {
        for (var _0xaa06ee = 0x0; _0xaa06ee < _0x470ab3.value.length; ++_0xaa06ee) {
          var _0x50da92 = _0x470ab3.value[_0xaa06ee].name;
          var _0x16455b = _0x470ab3.value[_0xaa06ee].number || 0x0;
          _0x5f3bf1[_0x50da92 && _0x50da92.length ? _0x50da92 : "NAME" + _0x16455b] = _0x16455b;
        }
      }
      var _0x252936 = new _0x8037c1(_0x470ab3.name && _0x470ab3.name.length ? _0x470ab3.name : "Enum" + _0x5624ad++, _0x5f3bf1, _0x10bd90(_0x470ab3.options, _0x4bc08b.EnumOptions));
      if (!_0x37ef77) {
        _0x252936._edition = _0x305e54;
      }
      return _0x252936;
    };
    _0x8037c1.prototype.toDescriptor = function () {
      var _0x253a89 = [];
      var _0x542a6e = 0x0;
      for (var _0x3c48cc = Object.keys(this.values); _0x542a6e < _0x3c48cc.length; ++_0x542a6e) {
        _0x253a89.push(_0x4bc08b.EnumValueDescriptorProto.create({
          'name': _0x3c48cc[_0x542a6e],
          'number': this.values[_0x3c48cc[_0x542a6e]]
        }));
      }
      return _0x4bc08b.EnumDescriptorProto.create({
        'name': this.name,
        'value': _0x253a89,
        'options': _0x2f4db0(this.options, _0x4bc08b.EnumOptions)
      });
    };
    var _0x107e02 = 0x0;
    _0x24e387.fromDescriptor = function (_0x4645fe) {
      if (typeof _0x4645fe.length === "number") {
        _0x4645fe = _0x4bc08b.OneofDescriptorProto.decode(_0x4645fe);
      }
      return new _0x24e387(_0x4645fe.name && _0x4645fe.name.length ? _0x4645fe.name : "oneof" + _0x107e02++);
    };
    _0x24e387.prototype.toDescriptor = function () {
      return _0x4bc08b.OneofDescriptorProto.create({
        'name': this.name
      });
    };
    var _0x2f8b5f = 0x0;
    _0x58aa66.fromDescriptor = function (_0x155afe, _0x2444a3, _0x4a45db) {
      if (typeof _0x155afe.length === "number") {
        _0x155afe = _0x4bc08b.ServiceDescriptorProto.decode(_0x155afe);
      }
      var _0x537e0b = new _0x58aa66(_0x155afe.name && _0x155afe.name.length ? _0x155afe.name : "Service" + _0x2f8b5f++, _0x10bd90(_0x155afe.options, _0x4bc08b.ServiceOptions));
      if (!_0x4a45db) {
        _0x537e0b._edition = _0x2444a3;
      }
      if (_0x155afe.method) {
        for (var _0x332ae2 = 0x0; _0x332ae2 < _0x155afe.method.length; ++_0x332ae2) {
          _0x537e0b.add(_0x2ea05d.fromDescriptor(_0x155afe.method[_0x332ae2]));
        }
      }
      return _0x537e0b;
    };
    _0x58aa66.prototype.toDescriptor = function () {
      var _0x26e164 = [];
      for (var _0x4e5e9e = 0x0; _0x4e5e9e < this.methodsArray.length; ++_0x4e5e9e) {
        _0x26e164.push(this._methodsArray[_0x4e5e9e].toDescriptor());
      }
      return _0x4bc08b.ServiceDescriptorProto.create({
        'name': this.name,
        'method': _0x26e164,
        'options': _0x2f4db0(this.options, _0x4bc08b.ServiceOptions)
      });
    };
    var _0xe2b563 = 0x0;
    _0x2ea05d.fromDescriptor = function (_0x37e4f1) {
      if (typeof _0x37e4f1.length === "number") {
        _0x37e4f1 = _0x4bc08b.MethodDescriptorProto.decode(_0x37e4f1);
      }
      return new _0x2ea05d(_0x37e4f1.name && _0x37e4f1.name.length ? _0x37e4f1.name : 'Method' + _0xe2b563++, "rpc", _0x37e4f1.inputType, _0x37e4f1.outputType, Boolean(_0x37e4f1.clientStreaming), Boolean(_0x37e4f1.serverStreaming), _0x10bd90(_0x37e4f1.options, _0x4bc08b.MethodOptions));
    };
    _0x2ea05d.prototype.toDescriptor = function () {
      return _0x4bc08b.MethodDescriptorProto.create({
        'name': this.name,
        'inputType': this.resolvedRequestType ? this.resolvedRequestType.fullName : this.requestType,
        'outputType': this.resolvedResponseType ? this.resolvedResponseType.fullName : this.responseType,
        'clientStreaming': this.requestStream,
        'serverStreaming': this.responseStream,
        'options': _0x2f4db0(this.options, _0x4bc08b.MethodOptions)
      });
    };
    function _0x5ab3c0(_0x15b3e0) {
      switch (_0x15b3e0) {
        case 0x1:
          return "double";
        case 0x2:
          return 'float';
        case 0x3:
          return 'int64';
        case 0x4:
          return "uint64";
        case 0x5:
          return 'int32';
        case 0x6:
          return "fixed64";
        case 0x7:
          return "fixed32";
        case 0x8:
          return "bool";
        case 0x9:
          return "string";
        case 0xc:
          return "bytes";
        case 0xd:
          return "uint32";
        case 0xf:
          return "sfixed32";
        case 0x10:
          return 'sfixed64';
        case 0x11:
          return "sint32";
        case 0x12:
          return 'sint64';
      }
      throw Error("illegal type: " + _0x15b3e0);
    }
    function _0x475c12(_0x1aa661) {
      switch (_0x1aa661) {
        case 0x1:
        case 0x2:
        case 0x3:
        case 0x4:
        case 0x5:
        case 0x6:
        case 0x7:
        case 0x8:
        case 0xd:
        case 0xe:
        case 0xf:
        case 0x10:
        case 0x11:
        case 0x12:
          return true;
      }
      return false;
    }
    function _0x3b953f(_0x3d637f, _0x162470, _0x193c51) {
      switch (_0x3d637f) {
        case "double":
          return 0x1;
        case 'float':
          return 0x2;
        case "int64":
          return 0x3;
        case "uint64":
          return 0x4;
        case "int32":
          return 0x5;
        case "fixed64":
          return 0x6;
        case "fixed32":
          return 0x7;
        case 'bool':
          return 0x8;
        case 'string':
          return 0x9;
        case 'bytes':
          return 0xc;
        case "uint32":
          return 0xd;
        case 'sfixed32':
          return 0xf;
        case "sfixed64":
          return 0x10;
        case "sint32":
          return 0x11;
        case "sint64":
          return 0x12;
      }
      if (_0x162470 instanceof _0x8037c1) {
        return 0xe;
      }
      if (_0x162470 instanceof _0x10f7be) {
        return _0x193c51 ? 0xa : 0xb;
      }
      throw Error("illegal type: " + _0x3d637f);
    }
    function _0x4c2d4b(_0x3c79e0, _0x21906e) {
      var _0x528d81 = {};
      var _0x13a901 = 0x0;
      var _0x1cbaf2;
      for (var _0xa87103; _0x13a901 < _0x21906e.fieldsArray.length; ++_0x13a901) {
        if ((_0xa87103 = (_0x1cbaf2 = _0x21906e._fieldsArray[_0x13a901]).name) === "uninterpretedOption") {
          continue;
        }
        if (!Object.prototype.hasOwnProperty.call(_0x3c79e0, _0xa87103)) {
          continue;
        }
        var _0x373c05 = _0x4fdf6a(_0xa87103);
        if (_0x1cbaf2.resolvedType instanceof _0x10f7be) {
          _0x528d81[_0x373c05] = _0x4c2d4b(_0x3c79e0[_0xa87103], _0x1cbaf2.resolvedType);
        } else {
          if (_0x1cbaf2.resolvedType instanceof _0x8037c1) {
            _0x528d81[_0x373c05] = _0x1cbaf2.resolvedType.valuesById[_0x3c79e0[_0xa87103]];
          } else {
            _0x528d81[_0x373c05] = _0x3c79e0[_0xa87103];
          }
        }
      }
      return _0x528d81;
    }
    function _0x10bd90(_0x236b62, _0x3420b0) {
      if (!_0x236b62) {
        return;
      }
      return _0x4c2d4b(_0x3420b0.toObject(_0x236b62), _0x3420b0);
    }
    function _0x3dac49(_0x22b6ee, _0x205fd4) {
      var _0x39de32 = {};
      var _0x1ed96c = Object.keys(_0x22b6ee);
      for (var _0x5d9530 = 0x0; _0x5d9530 < _0x1ed96c.length; ++_0x5d9530) {
        var _0x18eddf = _0x1ed96c[_0x5d9530];
        var _0x518a81 = _0xcaf3f8.util.camelCase(_0x18eddf);
        if (!Object.prototype.hasOwnProperty.call(_0x205fd4.fields, _0x518a81)) {
          continue;
        }
        var _0x133d0e = _0x205fd4.fields[_0x518a81];
        if (_0x133d0e.resolvedType instanceof _0x10f7be) {
          _0x39de32[_0x518a81] = _0x3dac49(_0x22b6ee[_0x18eddf], _0x133d0e.resolvedType);
        } else {
          _0x39de32[_0x518a81] = _0x22b6ee[_0x18eddf];
        }
        if (_0x133d0e.repeated && !Array.isArray(_0x39de32[_0x518a81])) {
          _0x39de32[_0x518a81] = [_0x39de32[_0x518a81]];
        }
      }
      return _0x39de32;
    }
    function _0x2f4db0(_0x518d76, _0x3cabeb) {
      if (!_0x518d76) {
        return;
      }
      return _0x3cabeb.fromObject(_0x3dac49(_0x518d76, _0x3cabeb));
    }
    function _0x21b919(_0x3d78d1, _0x5262d3) {
      var _0x4118ee = _0x3d78d1.fullName.split('.');
      var _0x5ca58d = _0x5262d3.fullName.split('.');
      var _0x47768d = 0x0;
      var _0x208f5f = 0x0;
      var _0x246ff2 = _0x5ca58d.length - 0x1;
      if (!(_0x3d78d1 instanceof _0x1adc2d) && _0x5262d3 instanceof _0x430287) {
        while (_0x47768d < _0x4118ee.length && _0x208f5f < _0x246ff2 && _0x4118ee[_0x47768d] === _0x5ca58d[_0x208f5f]) {
          var _0x5c82d3 = _0x5262d3.lookup(_0x4118ee[_0x47768d++], true);
          if (_0x5c82d3 !== null && _0x5c82d3 !== _0x5262d3) {
            break;
          }
          ++_0x208f5f;
        }
      } else {
        for (; _0x47768d < _0x4118ee.length && _0x208f5f < _0x246ff2 && _0x4118ee[_0x47768d] === _0x5ca58d[_0x208f5f]; ++_0x47768d, ++_0x208f5f) {
          ;
        }
      }
      return _0x5ca58d.slice(_0x208f5f).join('.');
    }
    function _0x4fdf6a(_0x31adb4) {
      return _0x31adb4.substring(0x0, 0x1) + _0x31adb4.substring(0x1).replace(/([A-Z])(?=[a-z]|$)/g, function (_0x55f30d, _0x3802a0) {
        return '_' + _0x3802a0.toLowerCase();
      });
    }
    function _0x447b40(_0x1a2c7c) {
      if (_0x1a2c7c.syntax === "editions") {
        switch (_0x1a2c7c.edition) {
          case _0x4bc08b.Edition.EDITION_2023:
            return "2023";
          default:
            throw Error("Unsupported edition " + _0x1a2c7c.edition);
        }
      }
      if (_0x1a2c7c.syntax === "proto3") {
        return "proto3";
      }
      return "proto2";
    }
    function _0x95b63e(_0x16d164, _0x1ca83d) {
      if (!_0x16d164) {
        return;
      }
      if (_0x16d164 === 'proto2' || _0x16d164 === "proto3") {
        _0x1ca83d.syntax = _0x16d164;
      } else {
        _0x1ca83d.syntax = 'editions';
        switch (_0x16d164) {
          case "2023":
            _0x1ca83d.edition = _0x4bc08b.Edition.EDITION_2023;
            break;
          default:
            throw Error("Unsupported edition " + _0x16d164);
        }
      }
    }
  });
  var Mc = y((_0x37ea85, _0x8ffc37) => {
    _0x8ffc37.exports = {
      'nested': {
        'google': {
          'nested': {
            'protobuf': {
              'nested': {
                'Api': {
                  'fields': {
                    'name': {
                      'type': 'string',
                      'id': 0x1
                    },
                    'methods': {
                      'rule': 'repeated',
                      'type': "Method",
                      'id': 0x2
                    },
                    'options': {
                      'rule': "repeated",
                      'type': "Option",
                      'id': 0x3
                    },
                    'version': {
                      'type': 'string',
                      'id': 0x4
                    },
                    'sourceContext': {
                      'type': "SourceContext",
                      'id': 0x5
                    },
                    'mixins': {
                      'rule': 'repeated',
                      'type': "Mixin",
                      'id': 0x6
                    },
                    'syntax': {
                      'type': "Syntax",
                      'id': 0x7
                    }
                  }
                },
                'Method': {
                  'fields': {
                    'name': {
                      'type': "string",
                      'id': 0x1
                    },
                    'requestTypeUrl': {
                      'type': "string",
                      'id': 0x2
                    },
                    'requestStreaming': {
                      'type': "bool",
                      'id': 0x3
                    },
                    'responseTypeUrl': {
                      'type': 'string',
                      'id': 0x4
                    },
                    'responseStreaming': {
                      'type': "bool",
                      'id': 0x5
                    },
                    'options': {
                      'rule': "repeated",
                      'type': "Option",
                      'id': 0x6
                    },
                    'syntax': {
                      'type': "Syntax",
                      'id': 0x7
                    }
                  }
                },
                'Mixin': {
                  'fields': {
                    'name': {
                      'type': "string",
                      'id': 0x1
                    },
                    'root': {
                      'type': "string",
                      'id': 0x2
                    }
                  }
                },
                'SourceContext': {
                  'fields': {
                    'fileName': {
                      'type': 'string',
                      'id': 0x1
                    }
                  }
                },
                'Option': {
                  'fields': {
                    'name': {
                      'type': 'string',
                      'id': 0x1
                    },
                    'value': {
                      'type': 'Any',
                      'id': 0x2
                    }
                  }
                },
                'Syntax': {
                  'values': {
                    'SYNTAX_PROTO2': 0x0,
                    'SYNTAX_PROTO3': 0x1
                  }
                }
              }
            }
          }
        }
      }
    };
  });
  var Sc = y((_0x3af7b3, _0x247c86) => {
    _0x247c86.exports = {
      'nested': {
        'google': {
          'nested': {
            'protobuf': {
              'nested': {
                'SourceContext': {
                  'fields': {
                    'fileName': {
                      'type': "string",
                      'id': 0x1
                    }
                  }
                }
              }
            }
          }
        }
      }
    };
  });
  var Uc = y((_0x3764a1, _0x5b40db) => {
    _0x5b40db.exports = {
      'nested': {
        'google': {
          'nested': {
            'protobuf': {
              'nested': {
                'Type': {
                  'fields': {
                    'name': {
                      'type': "string",
                      'id': 0x1
                    },
                    'fields': {
                      'rule': "repeated",
                      'type': "Field",
                      'id': 0x2
                    },
                    'oneofs': {
                      'rule': "repeated",
                      'type': "string",
                      'id': 0x3
                    },
                    'options': {
                      'rule': "repeated",
                      'type': 'Option',
                      'id': 0x4
                    },
                    'sourceContext': {
                      'type': "SourceContext",
                      'id': 0x5
                    },
                    'syntax': {
                      'type': 'Syntax',
                      'id': 0x6
                    }
                  }
                },
                'Field': {
                  'fields': {
                    'kind': {
                      'type': "Kind",
                      'id': 0x1
                    },
                    'cardinality': {
                      'type': "Cardinality",
                      'id': 0x2
                    },
                    'number': {
                      'type': "int32",
                      'id': 0x3
                    },
                    'name': {
                      'type': "string",
                      'id': 0x4
                    },
                    'typeUrl': {
                      'type': "string",
                      'id': 0x6
                    },
                    'oneofIndex': {
                      'type': 'int32',
                      'id': 0x7
                    },
                    'packed': {
                      'type': "bool",
                      'id': 0x8
                    },
                    'options': {
                      'rule': "repeated",
                      'type': "Option",
                      'id': 0x9
                    },
                    'jsonName': {
                      'type': "string",
                      'id': 0xa
                    },
                    'defaultValue': {
                      'type': "string",
                      'id': 0xb
                    }
                  },
                  'nested': {
                    'Kind': {
                      'values': {
                        'TYPE_UNKNOWN': 0x0,
                        'TYPE_DOUBLE': 0x1,
                        'TYPE_FLOAT': 0x2,
                        'TYPE_INT64': 0x3,
                        'TYPE_UINT64': 0x4,
                        'TYPE_INT32': 0x5,
                        'TYPE_FIXED64': 0x6,
                        'TYPE_FIXED32': 0x7,
                        'TYPE_BOOL': 0x8,
                        'TYPE_STRING': 0x9,
                        'TYPE_GROUP': 0xa,
                        'TYPE_MESSAGE': 0xb,
                        'TYPE_BYTES': 0xc,
                        'TYPE_UINT32': 0xd,
                        'TYPE_ENUM': 0xe,
                        'TYPE_SFIXED32': 0xf,
                        'TYPE_SFIXED64': 0x10,
                        'TYPE_SINT32': 0x11,
                        'TYPE_SINT64': 0x12
                      }
                    },
                    'Cardinality': {
                      'values': {
                        'CARDINALITY_UNKNOWN': 0x0,
                        'CARDINALITY_OPTIONAL': 0x1,
                        'CARDINALITY_REQUIRED': 0x2,
                        'CARDINALITY_REPEATED': 0x3
                      }
                    }
                  }
                },
                'Enum': {
                  'fields': {
                    'name': {
                      'type': "string",
                      'id': 0x1
                    },
                    'enumvalue': {
                      'rule': "repeated",
                      'type': "EnumValue",
                      'id': 0x2
                    },
                    'options': {
                      'rule': 'repeated',
                      'type': "Option",
                      'id': 0x3
                    },
                    'sourceContext': {
                      'type': "SourceContext",
                      'id': 0x4
                    },
                    'syntax': {
                      'type': "Syntax",
                      'id': 0x5
                    }
                  }
                },
                'EnumValue': {
                  'fields': {
                    'name': {
                      'type': "string",
                      'id': 0x1
                    },
                    'number': {
                      'type': "int32",
                      'id': 0x2
                    },
                    'options': {
                      'rule': "repeated",
                      'type': "Option",
                      'id': 0x3
                    }
                  }
                },
                'Option': {
                  'fields': {
                    'name': {
                      'type': "string",
                      'id': 0x1
                    },
                    'value': {
                      'type': "Any",
                      'id': 0x2
                    }
                  }
                },
                'Syntax': {
                  'values': {
                    'SYNTAX_PROTO2': 0x0,
                    'SYNTAX_PROTO3': 0x1
                  }
                },
                'Any': {
                  'fields': {
                    'type_url': {
                      'type': "string",
                      'id': 0x1
                    },
                    'value': {
                      'type': 'bytes',
                      'id': 0x2
                    }
                  }
                },
                'SourceContext': {
                  'fields': {
                    'fileName': {
                      'type': "string",
                      'id': 0x1
                    }
                  }
                }
              }
            }
          }
        }
      }
    };
  });
  var Cc = y(_0x596311 => {
    Object.defineProperty(_0x596311, "__esModule", {
      'value': true
    });
    _0x596311.addCommonProtos = _0x596311.loadProtosWithOptionsSync = _0x596311.loadProtosWithOptions = undefined;
    var _0x37e8b2 = e('fs');
    var _0x9a52ee = e("path");
    var _0xda6baf = P9();
    function _0x21b346(_0x2f5c4d, _0x29a3a2) {
      let _0x3839f2 = _0x2f5c4d.resolvePath;
      _0x2f5c4d.resolvePath = (_0x50f2be, _0x187feb) => {
        if (_0x9a52ee.isAbsolute(_0x187feb)) {
          return _0x187feb;
        }
        for (let _0x3b9a2c of _0x29a3a2) {
          let _0x4c4438 = _0x9a52ee.join(_0x3b9a2c, _0x187feb);
          try {
            _0x37e8b2.accessSync(_0x4c4438, _0x37e8b2.constants.R_OK);
            return _0x4c4438;
          } catch (_0x770ff7) {
            continue;
          }
        }
        process.emitWarning(_0x187feb + " not found in any of the include paths " + _0x29a3a2);
        return _0x3839f2(_0x50f2be, _0x187feb);
      };
    }
    async function _0x37e0fd(_0x36bb7f, _0x36ab25) {
      let _0x1a305c = new _0xda6baf.Root();
      _0x36ab25 = _0x36ab25 || {};
      if (_0x36ab25.includeDirs) {
        if (!Array.isArray(_0x36ab25.includeDirs)) {
          return Promise.reject(Error("The includeDirs option must be an array"));
        }
        _0x21b346(_0x1a305c, _0x36ab25.includeDirs);
      }
      let _0x2e9a9a = await _0x1a305c.load(_0x36bb7f, _0x36ab25);
      _0x2e9a9a.resolveAll();
      return _0x2e9a9a;
    }
    _0x596311.loadProtosWithOptions = _0x37e0fd;
    function _0x941449(_0x2441f1, _0x1996ae) {
      let _0xacbe0 = new _0xda6baf.Root();
      _0x1996ae = _0x1996ae || {};
      if (_0x1996ae.includeDirs) {
        if (!Array.isArray(_0x1996ae.includeDirs)) {
          throw Error("The includeDirs option must be an array");
        }
        _0x21b346(_0xacbe0, _0x1996ae.includeDirs);
      }
      let _0x4f3ad8 = _0xacbe0.loadSync(_0x2441f1, _0x1996ae);
      _0x4f3ad8.resolveAll();
      return _0x4f3ad8;
    }
    _0x596311.loadProtosWithOptionsSync = _0x941449;
    function _0x335924() {
      let _0x28e9ca = Mc();
      let _0x3d7892 = nL();
      let _0x16ad8b = Sc();
      let _0x228f07 = Uc();
      _0xda6baf.common("api", _0x28e9ca.nested.google.nested.protobuf.nested);
      _0xda6baf.common("descriptor", _0x3d7892.nested.google.nested.protobuf.nested);
      _0xda6baf.common("source_context", _0x16ad8b.nested.google.nested.protobuf.nested);
      _0xda6baf.common("type", _0x228f07.nested.google.nested.protobuf.nested);
    }
    _0x596311.addCommonProtos = _0x335924;
  });
  var qc = y((_0x5ae6f4, _0x138a15) => {
    (function (_0x18256b, _0x3834ca) {
      function _0x4b08b3(_0x1c4134) {
        return _0x1c4134['default'] || _0x1c4134;
      }
      if (typeof define === "function" && define.amd) {
        define([], function () {
          var _0x27a3c9 = {};
          _0x3834ca(_0x27a3c9);
          return _0x4b08b3(_0x27a3c9);
        });
      } else {
        if (typeof _0x5ae6f4 === "object") {
          _0x3834ca(_0x5ae6f4);
          if (typeof _0x138a15 === 'object') {
            _0x138a15.exports = _0x4b08b3(_0x5ae6f4);
          }
        } else {
          (function () {
            var _0x1b87f2 = {};
            _0x3834ca(_0x1b87f2);
            _0x18256b.Long = _0x4b08b3(_0x1b87f2);
          })();
        }
      }
    })(typeof globalThis < 'u' ? globalThis : typeof self < 'u' ? self : _0x5ae6f4, function (_0x30da57) {
      Object.defineProperty(_0x30da57, "__esModule", {
        'value': true
      });
      _0x30da57["default"] = undefined;
      var _0xfadb75 = null;
      try {
        _0xfadb75 = new WebAssembly.Instance(new WebAssembly.Module(new Uint8Array([0x0, 0x61, 0x73, 0x6d, 0x1, 0x0, 0x0, 0x0, 0x1, 0xd, 0x2, 0x60, 0x0, 0x1, 0x7f, 0x60, 0x4, 0x7f, 0x7f, 0x7f, 0x7f, 0x1, 0x7f, 0x3, 0x7, 0x6, 0x0, 0x1, 0x1, 0x1, 0x1, 0x1, 0x6, 0x6, 0x1, 0x7f, 0x1, 0x41, 0x0, 0xb, 0x7, 0x32, 0x6, 0x3, 0x6d, 0x75, 0x6c, 0x0, 0x1, 0x5, 0x64, 0x69, 0x76, 0x5f, 0x73, 0x0, 0x2, 0x5, 0x64, 0x69, 0x76, 0x5f, 0x75, 0x0, 0x3, 0x5, 0x72, 0x65, 0x6d, 0x5f, 0x73, 0x0, 0x4, 0x5, 0x72, 0x65, 0x6d, 0x5f, 0x75, 0x0, 0x5, 0x8, 0x67, 0x65, 0x74, 0x5f, 0x68, 0x69, 0x67, 0x68, 0x0, 0x0, 0xa, 0xbf, 0x1, 0x6, 0x4, 0x0, 0x23, 0x0, 0xb, 0x24, 0x1, 0x1, 0x7e, 0x20, 0x0, 0xad, 0x20, 0x1, 0xad, 0x42, 0x20, 0x86, 0x84, 0x20, 0x2, 0xad, 0x20, 0x3, 0xad, 0x42, 0x20, 0x86, 0x84, 0x7e, 0x22, 0x4, 0x42, 0x20, 0x87, 0xa7, 0x24, 0x0, 0x20, 0x4, 0xa7, 0xb, 0x24, 0x1, 0x1, 0x7e, 0x20, 0x0, 0xad, 0x20, 0x1, 0xad, 0x42, 0x20, 0x86, 0x84, 0x20, 0x2, 0xad, 0x20, 0x3, 0xad, 0x42, 0x20, 0x86, 0x84, 0x7f, 0x22, 0x4, 0x42, 0x20, 0x87, 0xa7, 0x24, 0x0, 0x20, 0x4, 0xa7, 0xb, 0x24, 0x1, 0x1, 0x7e, 0x20, 0x0, 0xad, 0x20, 0x1, 0xad, 0x42, 0x20, 0x86, 0x84, 0x20, 0x2, 0xad, 0x20, 0x3, 0xad, 0x42, 0x20, 0x86, 0x84, 0x80, 0x22, 0x4, 0x42, 0x20, 0x87, 0xa7, 0x24, 0x0, 0x20, 0x4, 0xa7, 0xb, 0x24, 0x1, 0x1, 0x7e, 0x20, 0x0, 0xad, 0x20, 0x1, 0xad, 0x42, 0x20, 0x86, 0x84, 0x20, 0x2, 0xad, 0x20, 0x3, 0xad, 0x42, 0x20, 0x86, 0x84, 0x81, 0x22, 0x4, 0x42, 0x20, 0x87, 0xa7, 0x24, 0x0, 0x20, 0x4, 0xa7, 0xb, 0x24, 0x1, 0x1, 0x7e, 0x20, 0x0, 0xad, 0x20, 0x1, 0xad, 0x42, 0x20, 0x86, 0x84, 0x20, 0x2, 0xad, 0x20, 0x3, 0xad, 0x42, 0x20, 0x86, 0x84, 0x82, 0x22, 0x4, 0x42, 0x20, 0x87, 0xa7, 0x24, 0x0, 0x20, 0x4, 0xa7, 0xb])), {}).exports;
      } catch {}
      function _0x2a6e13(_0x449389, _0x47b82, _0x339f52) {
        this.low = _0x449389 | 0x0;
        this.high = _0x47b82 | 0x0;
        this.unsigned = !!_0x339f52;
      }
      _0x2a6e13.prototype.__isLong__;
      Object.defineProperty(_0x2a6e13.prototype, '__isLong__', {
        'value': true
      });
      function _0x3bee57(_0x3760c7) {
        return (_0x3760c7 && _0x3760c7.__isLong__) === true;
      }
      function _0x4ab195(_0x2385df) {
        var _0x46e5b8 = Math.clz32(_0x2385df & -_0x2385df);
        return _0x2385df ? 0x1f - _0x46e5b8 : _0x46e5b8;
      }
      _0x2a6e13.isLong = _0x3bee57;
      var _0x175aa5 = {};
      var _0x4c7dfa = {};
      function _0x1741cb(_0x41f2ec, _0x5cc75b) {
        var _0x1e08cd;
        var _0x2e8dfd;
        var _0x4de2da;
        if (_0x5cc75b) {
          _0x41f2ec >>>= 0x0;
          if (_0x4de2da = 0x0 <= _0x41f2ec && _0x41f2ec < 0x100) {
            _0x2e8dfd = _0x4c7dfa[_0x41f2ec];
            if (_0x2e8dfd) {
              return _0x2e8dfd;
            }
          }
          _0x1e08cd = _0x4727fe(_0x41f2ec, 0x0, true);
          if (_0x4de2da) {
            _0x4c7dfa[_0x41f2ec] = _0x1e08cd;
          }
          return _0x1e08cd;
        } else {
          _0x41f2ec |= 0x0;
          if (_0x4de2da = -0x80 <= _0x41f2ec && _0x41f2ec < 0x80) {
            _0x2e8dfd = _0x175aa5[_0x41f2ec];
            if (_0x2e8dfd) {
              return _0x2e8dfd;
            }
          }
          _0x1e08cd = _0x4727fe(_0x41f2ec, _0x41f2ec < 0x0 ? -0x1 : 0x0, false);
          if (_0x4de2da) {
            _0x175aa5[_0x41f2ec] = _0x1e08cd;
          }
          return _0x1e08cd;
        }
      }
      _0x2a6e13.fromInt = _0x1741cb;
      function _0x17e79c(_0x4e157b, _0x45d9d6) {
        if (isNaN(_0x4e157b)) {
          return _0x45d9d6 ? _0x3ebae6 : _0x559e35;
        }
        if (_0x45d9d6) {
          if (_0x4e157b < 0x0) {
            return _0x3ebae6;
          }
          if (_0x4e157b >= 18446744073709552000) {
            return _0x14cee7;
          }
        } else {
          if (_0x4e157b <= -9223372036854776000) {
            return _0x59ea79;
          }
          if (_0x4e157b + 0x1 >= 9223372036854776000) {
            return _0x339fc3;
          }
        }
        if (_0x4e157b < 0x0) {
          return _0x17e79c(-_0x4e157b, _0x45d9d6).neg();
        }
        return _0x4727fe(_0x4e157b % 4294967296 | 0x0, _0x4e157b / 4294967296 | 0x0, _0x45d9d6);
      }
      _0x2a6e13.fromNumber = _0x17e79c;
      function _0x4727fe(_0xd9b058, _0x19ec8c, _0x2daebc) {
        return new _0x2a6e13(_0xd9b058, _0x19ec8c, _0x2daebc);
      }
      _0x2a6e13.fromBits = _0x4727fe;
      var _0x256caa = Math.pow;
      function _0x419642(_0x508587, _0x41dfb9, _0x1d603c) {
        if (_0x508587.length === 0x0) {
          throw Error("empty string");
        }
        if (typeof _0x41dfb9 === "number") {
          _0x1d603c = _0x41dfb9;
          _0x41dfb9 = false;
        } else {
          _0x41dfb9 = !!_0x41dfb9;
        }
        if (_0x508587 === "NaN" || _0x508587 === 'Infinity' || _0x508587 === "+Infinity" || _0x508587 === "-Infinity") {
          return _0x41dfb9 ? _0x3ebae6 : _0x559e35;
        }
        _0x1d603c = _0x1d603c || 0xa;
        if (_0x1d603c < 0x2 || 0x24 < _0x1d603c) {
          throw RangeError('radix');
        }
        var _0x4b2654;
        if ((_0x4b2654 = _0x508587.indexOf('-')) > 0x0) {
          throw Error("interior hyphen");
        } else {
          if (_0x4b2654 === 0x0) {
            return _0x419642(_0x508587.substring(0x1), _0x41dfb9, _0x1d603c).neg();
          }
        }
        var _0x56d6de = _0x17e79c(_0x256caa(_0x1d603c, 0x8));
        var _0x5a049f = _0x559e35;
        for (var _0x2ac9bb = 0x0; _0x2ac9bb < _0x508587.length; _0x2ac9bb += 0x8) {
          var _0x3bb14b = Math.min(0x8, _0x508587.length - _0x2ac9bb);
          var _0x51548e = parseInt(_0x508587.substring(_0x2ac9bb, _0x2ac9bb + _0x3bb14b), _0x1d603c);
          if (_0x3bb14b < 0x8) {
            var _0x2bc1e2 = _0x17e79c(_0x256caa(_0x1d603c, _0x3bb14b));
            _0x5a049f = _0x5a049f.mul(_0x2bc1e2).add(_0x17e79c(_0x51548e));
          } else {
            _0x5a049f = _0x5a049f.mul(_0x56d6de);
            _0x5a049f = _0x5a049f.add(_0x17e79c(_0x51548e));
          }
        }
        _0x5a049f.unsigned = _0x41dfb9;
        return _0x5a049f;
      }
      _0x2a6e13.fromString = _0x419642;
      function _0x2decb4(_0x5d6471, _0x453b9a) {
        if (typeof _0x5d6471 === "number") {
          return _0x17e79c(_0x5d6471, _0x453b9a);
        }
        if (typeof _0x5d6471 === 'string') {
          return _0x419642(_0x5d6471, _0x453b9a);
        }
        return _0x4727fe(_0x5d6471.low, _0x5d6471.high, typeof _0x453b9a === "boolean" ? _0x453b9a : _0x5d6471.unsigned);
      }
      _0x2a6e13.fromValue = _0x2decb4;
      var _0x3c81ba = _0x1741cb(0x1000000);
      var _0x559e35 = _0x1741cb(0x0);
      _0x2a6e13.ZERO = _0x559e35;
      var _0x3ebae6 = _0x1741cb(0x0, true);
      _0x2a6e13.UZERO = _0x3ebae6;
      var _0x2d1a71 = _0x1741cb(0x1);
      _0x2a6e13.ONE = _0x2d1a71;
      var _0x173e38 = _0x1741cb(0x1, true);
      _0x2a6e13.UONE = _0x173e38;
      var _0x227383 = _0x1741cb(-0x1);
      _0x2a6e13.NEG_ONE = _0x227383;
      var _0x339fc3 = _0x4727fe(-0x1, 0x7fffffff, false);
      _0x2a6e13.MAX_VALUE = _0x339fc3;
      var _0x14cee7 = _0x4727fe(-0x1, -0x1, true);
      _0x2a6e13.MAX_UNSIGNED_VALUE = _0x14cee7;
      var _0x59ea79 = _0x4727fe(0x0, -0x80000000, false);
      _0x2a6e13.MIN_VALUE = _0x59ea79;
      var _0x587a42 = _0x2a6e13.prototype;
      _0x587a42.toInt = function () {
        return this.unsigned ? this.low >>> 0x0 : this.low;
      };
      _0x587a42.toNumber = function () {
        if (this.unsigned) {
          return (this.high >>> 0x0) * 4294967296 + (this.low >>> 0x0);
        }
        return this.high * 4294967296 + (this.low >>> 0x0);
      };
      _0x587a42.toString = function (_0x239b70) {
        _0x239b70 = _0x239b70 || 0xa;
        if (_0x239b70 < 0x2 || 0x24 < _0x239b70) {
          throw RangeError("radix");
        }
        if (this.isZero()) {
          return '0';
        }
        if (this.isNegative()) {
          if (this.eq(_0x59ea79)) {
            var _0x439b79 = _0x17e79c(_0x239b70);
            var _0x2d1e62 = this.div(_0x439b79);
            var _0x5bf365 = _0x2d1e62.mul(_0x439b79).sub(this);
            return _0x2d1e62.toString(_0x239b70) + _0x5bf365.toInt().toString(_0x239b70);
          } else {
            return '-' + this.neg().toString(_0x239b70);
          }
        }
        var _0x2ace08 = _0x17e79c(_0x256caa(_0x239b70, 0x6), this.unsigned);
        var _0x5d3e4a = this;
        var _0x39f1f8 = '';
        while (true) {
          var _0x5d0dbc = _0x5d3e4a.div(_0x2ace08);
          var _0x4f33e7 = _0x5d3e4a.sub(_0x5d0dbc.mul(_0x2ace08)).toInt() >>> 0x0;
          var _0x3c9c3b = _0x4f33e7.toString(_0x239b70);
          _0x5d3e4a = _0x5d0dbc;
          if (_0x5d3e4a.isZero()) {
            return _0x3c9c3b + _0x39f1f8;
          } else {
            while (_0x3c9c3b.length < 0x6) {
              _0x3c9c3b = '0' + _0x3c9c3b;
            }
            _0x39f1f8 = '' + _0x3c9c3b + _0x39f1f8;
          }
        }
      };
      _0x587a42.getHighBits = function () {
        return this.high;
      };
      _0x587a42.getHighBitsUnsigned = function () {
        return this.high >>> 0x0;
      };
      _0x587a42.getLowBits = function () {
        return this.low;
      };
      _0x587a42.getLowBitsUnsigned = function () {
        return this.low >>> 0x0;
      };
      _0x587a42.getNumBitsAbs = function () {
        if (this.isNegative()) {
          return this.eq(_0x59ea79) ? 0x40 : this.neg().getNumBitsAbs();
        }
        var _0x2fe6be = this.high != 0x0 ? this.high : this.low;
        for (var _0x52f2ae = 0x1f; _0x52f2ae > 0x0; _0x52f2ae--) {
          if ((_0x2fe6be & 0x1 << _0x52f2ae) != 0x0) {
            break;
          }
        }
        return this.high != 0x0 ? _0x52f2ae + 0x21 : _0x52f2ae + 0x1;
      };
      _0x587a42.isSafeInteger = function () {
        var _0x3a082e = this.high >> 0x15;
        if (!_0x3a082e) {
          return true;
        }
        if (this.unsigned) {
          return false;
        }
        return _0x3a082e === -0x1 && !(this.low === 0x0 && this.high === -0x200000);
      };
      _0x587a42.isZero = function () {
        return this.high === 0x0 && this.low === 0x0;
      };
      _0x587a42.eqz = _0x587a42.isZero;
      _0x587a42.isNegative = function () {
        return !this.unsigned && this.high < 0x0;
      };
      _0x587a42.isPositive = function () {
        return this.unsigned || this.high >= 0x0;
      };
      _0x587a42.isOdd = function () {
        return (this.low & 0x1) === 0x1;
      };
      _0x587a42.isEven = function () {
        return (this.low & 0x1) === 0x0;
      };
      _0x587a42.equals = function (_0xdc966b) {
        if (!_0x3bee57(_0xdc966b)) {
          _0xdc966b = _0x2decb4(_0xdc966b);
        }
        if (this.unsigned !== _0xdc966b.unsigned && this.high >>> 0x1f === 0x1 && _0xdc966b.high >>> 0x1f === 0x1) {
          return false;
        }
        return this.high === _0xdc966b.high && this.low === _0xdc966b.low;
      };
      _0x587a42.eq = _0x587a42.equals;
      _0x587a42.notEquals = function (_0x341e14) {
        return !this.eq(_0x341e14);
      };
      _0x587a42.neq = _0x587a42.notEquals;
      _0x587a42.ne = _0x587a42.notEquals;
      _0x587a42.lessThan = function (_0x23f2cf) {
        return this.comp(_0x23f2cf) < 0x0;
      };
      _0x587a42.lt = _0x587a42.lessThan;
      _0x587a42.lessThanOrEqual = function (_0x43ed75) {
        return this.comp(_0x43ed75) <= 0x0;
      };
      _0x587a42.lte = _0x587a42.lessThanOrEqual;
      _0x587a42.le = _0x587a42.lessThanOrEqual;
      _0x587a42.greaterThan = function (_0x41c69b) {
        return this.comp(_0x41c69b) > 0x0;
      };
      _0x587a42.gt = _0x587a42.greaterThan;
      _0x587a42.greaterThanOrEqual = function (_0x3bdb30) {
        return this.comp(_0x3bdb30) >= 0x0;
      };
      _0x587a42.gte = _0x587a42.greaterThanOrEqual;
      _0x587a42.ge = _0x587a42.greaterThanOrEqual;
      _0x587a42.compare = function (_0x1dbd4e) {
        if (!_0x3bee57(_0x1dbd4e)) {
          _0x1dbd4e = _0x2decb4(_0x1dbd4e);
        }
        if (this.eq(_0x1dbd4e)) {
          return 0x0;
        }
        var _0x18e3b7 = this.isNegative();
        var _0x2398b1 = _0x1dbd4e.isNegative();
        if (_0x18e3b7 && !_0x2398b1) {
          return -0x1;
        }
        if (!_0x18e3b7 && _0x2398b1) {
          return 0x1;
        }
        if (!this.unsigned) {
          return this.sub(_0x1dbd4e).isNegative() ? -0x1 : 0x1;
        }
        return _0x1dbd4e.high >>> 0x0 > this.high >>> 0x0 || _0x1dbd4e.high === this.high && _0x1dbd4e.low >>> 0x0 > this.low >>> 0x0 ? -0x1 : 0x1;
      };
      _0x587a42.comp = _0x587a42.compare;
      _0x587a42.negate = function () {
        if (!this.unsigned && this.eq(_0x59ea79)) {
          return _0x59ea79;
        }
        return this.not().add(_0x2d1a71);
      };
      _0x587a42.neg = _0x587a42.negate;
      _0x587a42.add = function (_0x3e35d4) {
        if (!_0x3bee57(_0x3e35d4)) {
          _0x3e35d4 = _0x2decb4(_0x3e35d4);
        }
        var _0x127f9e = this.high >>> 0x10;
        var _0x243070 = this.high & 0xffff;
        var _0x32966c = this.low >>> 0x10;
        var _0x1f3993 = this.low & 0xffff;
        var _0x539c3e = _0x3e35d4.high >>> 0x10;
        var _0x70b6fa = _0x3e35d4.high & 0xffff;
        var _0x2263ce = _0x3e35d4.low >>> 0x10;
        var _0x24cc47 = _0x3e35d4.low & 0xffff;
        var _0x405a72 = 0x0;
        var _0xa3a842 = 0x0;
        var _0xa79b65 = 0x0;
        var _0x3af159 = 0x0;
        _0x3af159 += _0x1f3993 + _0x24cc47;
        _0xa79b65 += _0x3af159 >>> 0x10;
        _0x3af159 &= 0xffff;
        _0xa79b65 += _0x32966c + _0x2263ce;
        _0xa3a842 += _0xa79b65 >>> 0x10;
        _0xa79b65 &= 0xffff;
        _0xa3a842 += _0x243070 + _0x70b6fa;
        _0x405a72 += _0xa3a842 >>> 0x10;
        _0xa3a842 &= 0xffff;
        _0x405a72 += _0x127f9e + _0x539c3e;
        _0x405a72 &= 0xffff;
        return _0x4727fe(_0xa79b65 << 0x10 | _0x3af159, _0x405a72 << 0x10 | _0xa3a842, this.unsigned);
      };
      _0x587a42.subtract = function (_0x15f19a) {
        if (!_0x3bee57(_0x15f19a)) {
          _0x15f19a = _0x2decb4(_0x15f19a);
        }
        return this.add(_0x15f19a.neg());
      };
      _0x587a42.sub = _0x587a42.subtract;
      _0x587a42.multiply = function (_0x2d2030) {
        if (this.isZero()) {
          return this;
        }
        if (!_0x3bee57(_0x2d2030)) {
          _0x2d2030 = _0x2decb4(_0x2d2030);
        }
        if (_0xfadb75) {
          var _0x57d525 = _0xfadb75.mul(this.low, this.high, _0x2d2030.low, _0x2d2030.high);
          return _0x4727fe(_0x57d525, _0xfadb75.get_high(), this.unsigned);
        }
        if (_0x2d2030.isZero()) {
          return this.unsigned ? _0x3ebae6 : _0x559e35;
        }
        if (this.eq(_0x59ea79)) {
          return _0x2d2030.isOdd() ? _0x59ea79 : _0x559e35;
        }
        if (_0x2d2030.eq(_0x59ea79)) {
          return this.isOdd() ? _0x59ea79 : _0x559e35;
        }
        if (this.isNegative()) {
          if (_0x2d2030.isNegative()) {
            return this.neg().mul(_0x2d2030.neg());
          } else {
            return this.neg().mul(_0x2d2030).neg();
          }
        } else {
          if (_0x2d2030.isNegative()) {
            return this.mul(_0x2d2030.neg()).neg();
          }
        }
        if (this.lt(_0x3c81ba) && _0x2d2030.lt(_0x3c81ba)) {
          return _0x17e79c(this.toNumber() * _0x2d2030.toNumber(), this.unsigned);
        }
        var _0x184efa = this.high >>> 0x10;
        var _0xe57008 = this.high & 0xffff;
        var _0x2e6f47 = this.low >>> 0x10;
        var _0x11442b = this.low & 0xffff;
        var _0x472a7d = _0x2d2030.high >>> 0x10;
        var _0x302505 = _0x2d2030.high & 0xffff;
        var _0xd8796c = _0x2d2030.low >>> 0x10;
        var _0x40a021 = _0x2d2030.low & 0xffff;
        var _0x36aba3 = 0x0;
        var _0x585958 = 0x0;
        var _0x47f5a4 = 0x0;
        var _0x1225a6 = 0x0;
        _0x1225a6 += _0x11442b * _0x40a021;
        _0x47f5a4 += _0x1225a6 >>> 0x10;
        _0x1225a6 &= 0xffff;
        _0x47f5a4 += _0x2e6f47 * _0x40a021;
        _0x585958 += _0x47f5a4 >>> 0x10;
        _0x47f5a4 &= 0xffff;
        _0x47f5a4 += _0x11442b * _0xd8796c;
        _0x585958 += _0x47f5a4 >>> 0x10;
        _0x47f5a4 &= 0xffff;
        _0x585958 += _0xe57008 * _0x40a021;
        _0x36aba3 += _0x585958 >>> 0x10;
        _0x585958 &= 0xffff;
        _0x585958 += _0x2e6f47 * _0xd8796c;
        _0x36aba3 += _0x585958 >>> 0x10;
        _0x585958 &= 0xffff;
        _0x585958 += _0x11442b * _0x302505;
        _0x36aba3 += _0x585958 >>> 0x10;
        _0x585958 &= 0xffff;
        _0x36aba3 += _0x184efa * _0x40a021 + _0xe57008 * _0xd8796c + _0x2e6f47 * _0x302505 + _0x11442b * _0x472a7d;
        _0x36aba3 &= 0xffff;
        return _0x4727fe(_0x47f5a4 << 0x10 | _0x1225a6, _0x36aba3 << 0x10 | _0x585958, this.unsigned);
      };
      _0x587a42.mul = _0x587a42.multiply;
      _0x587a42.divide = function (_0x3dcd2e) {
        if (!_0x3bee57(_0x3dcd2e)) {
          _0x3dcd2e = _0x2decb4(_0x3dcd2e);
        }
        if (_0x3dcd2e.isZero()) {
          throw Error("division by zero");
        }
        if (_0xfadb75) {
          if (!this.unsigned && this.high === -0x80000000 && _0x3dcd2e.low === -0x1 && _0x3dcd2e.high === -0x1) {
            return this;
          }
          var _0x561438 = (this.unsigned ? _0xfadb75.div_u : _0xfadb75.div_s)(this.low, this.high, _0x3dcd2e.low, _0x3dcd2e.high);
          return _0x4727fe(_0x561438, _0xfadb75.get_high(), this.unsigned);
        }
        if (this.isZero()) {
          return this.unsigned ? _0x3ebae6 : _0x559e35;
        }
        var _0x3e7554;
        var _0x4dd2aa;
        var _0x391ae6;
        if (!this.unsigned) {
          if (this.eq(_0x59ea79)) {
            if (_0x3dcd2e.eq(_0x2d1a71) || _0x3dcd2e.eq(_0x227383)) {
              return _0x59ea79;
            } else {
              if (_0x3dcd2e.eq(_0x59ea79)) {
                return _0x2d1a71;
              } else {
                var _0x5d07a3 = this.shr(0x1);
                _0x3e7554 = _0x5d07a3.div(_0x3dcd2e).shl(0x1);
                if (_0x3e7554.eq(_0x559e35)) {
                  return _0x3dcd2e.isNegative() ? _0x2d1a71 : _0x227383;
                } else {
                  _0x4dd2aa = this.sub(_0x3dcd2e.mul(_0x3e7554));
                  _0x391ae6 = _0x3e7554.add(_0x4dd2aa.div(_0x3dcd2e));
                  return _0x391ae6;
                }
              }
            }
          } else {
            if (_0x3dcd2e.eq(_0x59ea79)) {
              return this.unsigned ? _0x3ebae6 : _0x559e35;
            }
          }
          if (this.isNegative()) {
            if (_0x3dcd2e.isNegative()) {
              return this.neg().div(_0x3dcd2e.neg());
            }
            return this.neg().div(_0x3dcd2e).neg();
          } else {
            if (_0x3dcd2e.isNegative()) {
              return this.div(_0x3dcd2e.neg()).neg();
            }
          }
          _0x391ae6 = _0x559e35;
        } else {
          if (!_0x3dcd2e.unsigned) {
            _0x3dcd2e = _0x3dcd2e.toUnsigned();
          }
          if (_0x3dcd2e.gt(this)) {
            return _0x3ebae6;
          }
          if (_0x3dcd2e.gt(this.shru(0x1))) {
            return _0x173e38;
          }
          _0x391ae6 = _0x3ebae6;
        }
        _0x4dd2aa = this;
        while (_0x4dd2aa.gte(_0x3dcd2e)) {
          _0x3e7554 = Math.max(0x1, Math.floor(_0x4dd2aa.toNumber() / _0x3dcd2e.toNumber()));
          var _0x2e5b77 = Math.ceil(Math.log(_0x3e7554) / Math.LN2);
          var _0x6aa48d = _0x2e5b77 <= 0x30 ? 0x1 : _0x256caa(0x2, _0x2e5b77 - 0x30);
          var _0x1bd89a = _0x17e79c(_0x3e7554);
          var _0x5a3bb4 = _0x1bd89a.mul(_0x3dcd2e);
          while (_0x5a3bb4.isNegative() || _0x5a3bb4.gt(_0x4dd2aa)) {
            _0x3e7554 -= _0x6aa48d;
            _0x1bd89a = _0x17e79c(_0x3e7554, this.unsigned);
            _0x5a3bb4 = _0x1bd89a.mul(_0x3dcd2e);
          }
          if (_0x1bd89a.isZero()) {
            _0x1bd89a = _0x2d1a71;
          }
          _0x391ae6 = _0x391ae6.add(_0x1bd89a);
          _0x4dd2aa = _0x4dd2aa.sub(_0x5a3bb4);
        }
        return _0x391ae6;
      };
      _0x587a42.div = _0x587a42.divide;
      _0x587a42.modulo = function (_0x45f411) {
        if (!_0x3bee57(_0x45f411)) {
          _0x45f411 = _0x2decb4(_0x45f411);
        }
        if (_0xfadb75) {
          var _0x2294e8 = (this.unsigned ? _0xfadb75.rem_u : _0xfadb75.rem_s)(this.low, this.high, _0x45f411.low, _0x45f411.high);
          return _0x4727fe(_0x2294e8, _0xfadb75.get_high(), this.unsigned);
        }
        return this.sub(this.div(_0x45f411).mul(_0x45f411));
      };
      _0x587a42.mod = _0x587a42.modulo;
      _0x587a42.rem = _0x587a42.modulo;
      _0x587a42.not = function () {
        return _0x4727fe(~this.low, ~this.high, this.unsigned);
      };
      _0x587a42.countLeadingZeros = function () {
        return this.high ? Math.clz32(this.high) : Math.clz32(this.low) + 0x20;
      };
      _0x587a42.clz = _0x587a42.countLeadingZeros;
      _0x587a42.countTrailingZeros = function () {
        return this.low ? _0x4ab195(this.low) : _0x4ab195(this.high) + 0x20;
      };
      _0x587a42.ctz = _0x587a42.countTrailingZeros;
      _0x587a42.and = function (_0x3e6cb4) {
        if (!_0x3bee57(_0x3e6cb4)) {
          _0x3e6cb4 = _0x2decb4(_0x3e6cb4);
        }
        return _0x4727fe(this.low & _0x3e6cb4.low, this.high & _0x3e6cb4.high, this.unsigned);
      };
      _0x587a42.or = function (_0x1b2548) {
        if (!_0x3bee57(_0x1b2548)) {
          _0x1b2548 = _0x2decb4(_0x1b2548);
        }
        return _0x4727fe(this.low | _0x1b2548.low, this.high | _0x1b2548.high, this.unsigned);
      };
      _0x587a42.xor = function (_0x3a7976) {
        if (!_0x3bee57(_0x3a7976)) {
          _0x3a7976 = _0x2decb4(_0x3a7976);
        }
        return _0x4727fe(this.low ^ _0x3a7976.low, this.high ^ _0x3a7976.high, this.unsigned);
      };
      _0x587a42.shiftLeft = function (_0x3565a8) {
        if (_0x3bee57(_0x3565a8)) {
          _0x3565a8 = _0x3565a8.toInt();
        }
        if ((_0x3565a8 &= 0x3f) === 0x0) {
          return this;
        } else {
          if (_0x3565a8 < 0x20) {
            return _0x4727fe(this.low << _0x3565a8, this.high << _0x3565a8 | this.low >>> 0x20 - _0x3565a8, this.unsigned);
          } else {
            return _0x4727fe(0x0, this.low << _0x3565a8 - 0x20, this.unsigned);
          }
        }
      };
      _0x587a42.shl = _0x587a42.shiftLeft;
      _0x587a42.shiftRight = function (_0x248a7b) {
        if (_0x3bee57(_0x248a7b)) {
          _0x248a7b = _0x248a7b.toInt();
        }
        if ((_0x248a7b &= 0x3f) === 0x0) {
          return this;
        } else {
          if (_0x248a7b < 0x20) {
            return _0x4727fe(this.low >>> _0x248a7b | this.high << 0x20 - _0x248a7b, this.high >> _0x248a7b, this.unsigned);
          } else {
            return _0x4727fe(this.high >> _0x248a7b - 0x20, this.high >= 0x0 ? 0x0 : -0x1, this.unsigned);
          }
        }
      };
      _0x587a42.shr = _0x587a42.shiftRight;
      _0x587a42.shiftRightUnsigned = function (_0x1784a0) {
        if (_0x3bee57(_0x1784a0)) {
          _0x1784a0 = _0x1784a0.toInt();
        }
        if ((_0x1784a0 &= 0x3f) === 0x0) {
          return this;
        }
        if (_0x1784a0 < 0x20) {
          return _0x4727fe(this.low >>> _0x1784a0 | this.high << 0x20 - _0x1784a0, this.high >>> _0x1784a0, this.unsigned);
        }
        if (_0x1784a0 === 0x20) {
          return _0x4727fe(this.high, 0x0, this.unsigned);
        }
        return _0x4727fe(this.high >>> _0x1784a0 - 0x20, 0x0, this.unsigned);
      };
      _0x587a42.shru = _0x587a42.shiftRightUnsigned;
      _0x587a42.shr_u = _0x587a42.shiftRightUnsigned;
      _0x587a42.rotateLeft = function (_0x2e5999) {
        var _0xdf65ab;
        if (_0x3bee57(_0x2e5999)) {
          _0x2e5999 = _0x2e5999.toInt();
        }
        if ((_0x2e5999 &= 0x3f) === 0x0) {
          return this;
        }
        if (_0x2e5999 === 0x20) {
          return _0x4727fe(this.high, this.low, this.unsigned);
        }
        if (_0x2e5999 < 0x20) {
          _0xdf65ab = 0x20 - _0x2e5999;
          return _0x4727fe(this.low << _0x2e5999 | this.high >>> _0xdf65ab, this.high << _0x2e5999 | this.low >>> _0xdf65ab, this.unsigned);
        }
        _0x2e5999 -= 0x20;
        _0xdf65ab = 0x20 - _0x2e5999;
        return _0x4727fe(this.high << _0x2e5999 | this.low >>> _0xdf65ab, this.low << _0x2e5999 | this.high >>> _0xdf65ab, this.unsigned);
      };
      _0x587a42.rotl = _0x587a42.rotateLeft;
      _0x587a42.rotateRight = function (_0x225d95) {
        var _0x1ce28c;
        if (_0x3bee57(_0x225d95)) {
          _0x225d95 = _0x225d95.toInt();
        }
        if ((_0x225d95 &= 0x3f) === 0x0) {
          return this;
        }
        if (_0x225d95 === 0x20) {
          return _0x4727fe(this.high, this.low, this.unsigned);
        }
        if (_0x225d95 < 0x20) {
          _0x1ce28c = 0x20 - _0x225d95;
          return _0x4727fe(this.high << _0x1ce28c | this.low >>> _0x225d95, this.low << _0x1ce28c | this.high >>> _0x225d95, this.unsigned);
        }
        _0x225d95 -= 0x20;
        _0x1ce28c = 0x20 - _0x225d95;
        return _0x4727fe(this.low << _0x1ce28c | this.high >>> _0x225d95, this.high << _0x1ce28c | this.low >>> _0x225d95, this.unsigned);
      };
      _0x587a42.rotr = _0x587a42.rotateRight;
      _0x587a42.toSigned = function () {
        if (!this.unsigned) {
          return this;
        }
        return _0x4727fe(this.low, this.high, false);
      };
      _0x587a42.toUnsigned = function () {
        if (this.unsigned) {
          return this;
        }
        return _0x4727fe(this.low, this.high, true);
      };
      _0x587a42.toBytes = function (_0x6a19dc) {
        return _0x6a19dc ? this.toBytesLE() : this.toBytesBE();
      };
      _0x587a42.toBytesLE = function () {
        var _0x591e0b = this.high;
        var _0x103abf = this.low;
        return [_0x103abf & 0xff, _0x103abf >>> 0x8 & 0xff, _0x103abf >>> 0x10 & 0xff, _0x103abf >>> 0x18, _0x591e0b & 0xff, _0x591e0b >>> 0x8 & 0xff, _0x591e0b >>> 0x10 & 0xff, _0x591e0b >>> 0x18];
      };
      _0x587a42.toBytesBE = function () {
        var _0x5b709a = this.high;
        var _0x381539 = this.low;
        return [_0x5b709a >>> 0x18, _0x5b709a >>> 0x10 & 0xff, _0x5b709a >>> 0x8 & 0xff, _0x5b709a & 0xff, _0x381539 >>> 0x18, _0x381539 >>> 0x10 & 0xff, _0x381539 >>> 0x8 & 0xff, _0x381539 & 0xff];
      };
      _0x2a6e13.fromBytes = function (_0x168898, _0x21abc0, _0x5f27a2) {
        return _0x5f27a2 ? _0x2a6e13.fromBytesLE(_0x168898, _0x21abc0) : _0x2a6e13.fromBytesBE(_0x168898, _0x21abc0);
      };
      _0x2a6e13.fromBytesLE = function (_0x3a9bd5, _0x3051cd) {
        return new _0x2a6e13(_0x3a9bd5[0x0] | _0x3a9bd5[0x1] << 0x8 | _0x3a9bd5[0x2] << 0x10 | _0x3a9bd5[0x3] << 0x18, _0x3a9bd5[0x4] | _0x3a9bd5[0x5] << 0x8 | _0x3a9bd5[0x6] << 0x10 | _0x3a9bd5[0x7] << 0x18, _0x3051cd);
      };
      _0x2a6e13.fromBytesBE = function (_0x712c18, _0x3d1862) {
        return new _0x2a6e13(_0x712c18[0x4] << 0x18 | _0x712c18[0x5] << 0x10 | _0x712c18[0x6] << 0x8 | _0x712c18[0x7], _0x712c18[0x0] << 0x18 | _0x712c18[0x1] << 0x10 | _0x712c18[0x2] << 0x8 | _0x712c18[0x3], _0x3d1862);
      };
      if (typeof BigInt === "function") {
        _0x2a6e13.fromBigInt = function (_0x57ca23, _0x427f46) {
          var _0x43969e = Number(BigInt.asIntN(0x20, _0x57ca23));
          var _0x3ecd8d = Number(BigInt.asIntN(0x20, _0x57ca23 >> BigInt(0x20)));
          return _0x4727fe(_0x43969e, _0x3ecd8d, _0x427f46);
        };
        _0x2a6e13.fromValue = function (_0x3b116e, _0x421daa) {
          if (typeof _0x3b116e === "bigint") {
            return _0x2a6e13.fromBigInt(_0x3b116e, _0x421daa);
          }
          return _0x2decb4(_0x3b116e, _0x421daa);
        };
        _0x587a42.toBigInt = function () {
          var _0x25d473 = BigInt(this.low >>> 0x0);
          var _0x30d6bd = BigInt(this.unsigned ? this.high >>> 0x0 : this.high);
          return _0x30d6bd << BigInt(0x20) | _0x25d473;
        };
      }
    });
  });
  var aK = y(_0x4fcddb => {
    Object.defineProperty(_0x4fcddb, "__esModule", {
      'value': true
    });
    _0x4fcddb.loadFileDescriptorSetFromObject = _0x4fcddb.loadFileDescriptorSetFromBuffer = _0x4fcddb.fromJSON = _0x4fcddb.loadSync = _0x4fcddb.load = _0x4fcddb.IdempotencyLevel = _0x4fcddb.isAnyExtension = _0x4fcddb.Long = undefined;
    var _0x540d8c = Sb();
    var _0x59e961 = P9();
    var _0xd78185 = Lc();
    var _0x1c53c9 = Cc();
    var _0x9de445 = qc();
    _0x4fcddb.Long = _0x9de445;
    function _0x293097(_0x48c755) {
      return "@type" in _0x48c755 && typeof _0x48c755['@type'] === 'string';
    }
    _0x4fcddb.isAnyExtension = _0x293097;
    var _0x39dca2;
    (function (_0x231efa) {
      _0x231efa.IDEMPOTENCY_UNKNOWN = "IDEMPOTENCY_UNKNOWN";
      _0x231efa.NO_SIDE_EFFECTS = "NO_SIDE_EFFECTS";
      _0x231efa.IDEMPOTENT = "IDEMPOTENT";
    })(_0x39dca2 = _0x4fcddb.IdempotencyLevel || (_0x4fcddb.IdempotencyLevel = {}));
    var _0x27ab78 = {
      'longs': String,
      'enums': String,
      'bytes': String,
      'defaults': true,
      'oneofs': true,
      'json': true
    };
    function _0x5c0193(_0x59729e, _0x2f4a95) {
      if (_0x59729e === '') {
        return _0x2f4a95;
      } else {
        return _0x59729e + '.' + _0x2f4a95;
      }
    }
    function _0x1bc8b0(_0x3b7eae) {
      return _0x3b7eae instanceof _0x59e961.Service || _0x3b7eae instanceof _0x59e961.Type || _0x3b7eae instanceof _0x59e961.Enum;
    }
    function _0xc13b5c(_0x41e491) {
      return _0x41e491 instanceof _0x59e961.Namespace || _0x41e491 instanceof _0x59e961.Root;
    }
    function _0x138322(_0x1cb6a7, _0x355bbf) {
      let _0x4d4da9 = _0x5c0193(_0x355bbf, _0x1cb6a7.name);
      if (_0x1bc8b0(_0x1cb6a7)) {
        return [[_0x4d4da9, _0x1cb6a7]];
      } else {
        if (_0xc13b5c(_0x1cb6a7) && typeof _0x1cb6a7.nested < 'u') {
          return Object.keys(_0x1cb6a7.nested).map(_0x1dedf0 => {
            return _0x138322(_0x1cb6a7.nested[_0x1dedf0], _0x4d4da9);
          }).reduce((_0xb5ca89, _0x3a36da) => _0xb5ca89.concat(_0x3a36da), []);
        }
      }
      return [];
    }
    function _0x1b4e67(_0x6986cf, _0xf00bc1) {
      return function (_0x5e9934) {
        return _0x6986cf.toObject(_0x6986cf.decode(_0x5e9934), _0xf00bc1);
      };
    }
    function _0x2c332f(_0x43bbfd) {
      return function (_0x4015b2) {
        if (Array.isArray(_0x4015b2)) {
          throw Error("Failed to serialize message: expected object with " + _0x43bbfd.name + " structure, got array instead");
        }
        let _0x4d94b6 = _0x43bbfd.fromObject(_0x4015b2);
        return _0x43bbfd.encode(_0x4d94b6).finish();
      };
    }
    function _0x2b69c6(_0x29de8f) {
      return (_0x29de8f || []).reduce((_0x5bf425, _0x43ddb4) => {
        for (let [_0x4f9b45, _0x144340] of Object.entries(_0x43ddb4)) switch (_0x4f9b45) {
          case "uninterpreted_option":
            _0x5bf425.uninterpreted_option.push(_0x43ddb4.uninterpreted_option);
            break;
          default:
            _0x5bf425[_0x4f9b45] = _0x144340;
        }
        return _0x5bf425;
      }, {
        'deprecated': false,
        'idempotency_level': _0x39dca2.IDEMPOTENCY_UNKNOWN,
        'uninterpreted_option': []
      });
    }
    function _0x1c4e30(_0x1e0944, _0x348b01, _0x4e40ff, _0x727cbb) {
      let {
        resolvedRequestType: _0x109e40,
        resolvedResponseType: _0x10e76c
      } = _0x1e0944;
      return {
        'path': '/' + _0x348b01 + '/' + _0x1e0944.name,
        'requestStream': !!_0x1e0944.requestStream,
        'responseStream': !!_0x1e0944.responseStream,
        'requestSerialize': _0x2c332f(_0x109e40),
        'requestDeserialize': _0x1b4e67(_0x109e40, _0x4e40ff),
        'responseSerialize': _0x2c332f(_0x10e76c),
        'responseDeserialize': _0x1b4e67(_0x10e76c, _0x4e40ff),
        'originalName': _0x540d8c(_0x1e0944.name),
        'requestType': _0x41e8e5(_0x109e40, _0x4e40ff, _0x727cbb),
        'responseType': _0x41e8e5(_0x10e76c, _0x4e40ff, _0x727cbb),
        'options': _0x2b69c6(_0x1e0944.parsedOptions)
      };
    }
    function _0xd22c26(_0x5940e5, _0x2f9dc9, _0xd66f4, _0xe6e5d2) {
      let _0x57a3f2 = {};
      for (let _0x379b07 of _0x5940e5.methodsArray) _0x57a3f2[_0x379b07.name] = _0x1c4e30(_0x379b07, _0x2f9dc9, _0xd66f4, _0xe6e5d2);
      return _0x57a3f2;
    }
    function _0x41e8e5(_0x385a8, _0x152c75, _0x2d3f30) {
      let _0x1fd638 = _0x385a8.toDescriptor("proto3");
      return {
        'format': "Protocol Buffer 3 DescriptorProto",
        'type': _0x1fd638.$type.toObject(_0x1fd638, _0x27ab78),
        'fileDescriptorProtos': _0x2d3f30,
        'serialize': _0x2c332f(_0x385a8),
        'deserialize': _0x1b4e67(_0x385a8, _0x152c75)
      };
    }
    function _0x5cde58(_0x56e5df, _0x1fa0ea) {
      let _0xde7d2d = _0x56e5df.toDescriptor('proto3');
      return {
        'format': "Protocol Buffer 3 EnumDescriptorProto",
        'type': _0xde7d2d.$type.toObject(_0xde7d2d, _0x27ab78),
        'fileDescriptorProtos': _0x1fa0ea
      };
    }
    function _0x519163(_0x208a89, _0x302149, _0x583a12, _0x1774f3) {
      if (_0x208a89 instanceof _0x59e961.Service) {
        return _0xd22c26(_0x208a89, _0x302149, _0x583a12, _0x1774f3);
      } else {
        if (_0x208a89 instanceof _0x59e961.Type) {
          return _0x41e8e5(_0x208a89, _0x583a12, _0x1774f3);
        } else {
          if (_0x208a89 instanceof _0x59e961.Enum) {
            return _0x5cde58(_0x208a89, _0x1774f3);
          } else {
            throw Error("Type mismatch in reflection object handling");
          }
        }
      }
    }
    function _0x4fba5d(_0x353583, _0x284f12) {
      let _0x53aca4 = {};
      _0x353583.resolveAll();
      let _0x78e34e = _0x353583.toDescriptor("proto3").file.map(_0xa027a5 => Buffer.from(_0xd78185.FileDescriptorProto.encode(_0xa027a5).finish()));
      for (let [_0x129453, _0x20a391] of _0x138322(_0x353583, '')) _0x53aca4[_0x129453] = _0x519163(_0x20a391, _0x129453, _0x284f12, _0x78e34e);
      return _0x53aca4;
    }
    function _0xf441b4(_0x2c27f4, _0x1e6857) {
      _0x1e6857 = _0x1e6857 || {};
      let _0x172504 = _0x59e961.Root.fromDescriptor(_0x2c27f4);
      _0x172504.resolveAll();
      return _0x4fba5d(_0x172504, _0x1e6857);
    }
    function _0x2cd2c1(_0x424e6f, _0x27b857) {
      0x0;
      return _0x1c53c9.loadProtosWithOptions(_0x424e6f, _0x27b857).then(_0x3dedbe => {
        return _0x4fba5d(_0x3dedbe, _0x27b857);
      });
    }
    _0x4fcddb.load = _0x2cd2c1;
    function _0x17d24b(_0x171c9b, _0x5bee0b) {
      0x0;
      let _0x5bc037 = _0x1c53c9.loadProtosWithOptionsSync(_0x171c9b, _0x5bee0b);
      return _0x4fba5d(_0x5bc037, _0x5bee0b);
    }
    _0x4fcddb.loadSync = _0x17d24b;
    function _0x46cc9c(_0x1ec4e5, _0x1447d2) {
      _0x1447d2 = _0x1447d2 || {};
      let _0x183a11 = _0x59e961.Root.fromJSON(_0x1ec4e5);
      _0x183a11.resolveAll();
      return _0x4fba5d(_0x183a11, _0x1447d2);
    }
    _0x4fcddb.fromJSON = _0x46cc9c;
    function _0x57a8d9(_0x2e50c5, _0x38e264) {
      let _0x49aebd = _0xd78185.FileDescriptorSet.decode(_0x2e50c5);
      return _0xf441b4(_0x49aebd, _0x38e264);
    }
    _0x4fcddb.loadFileDescriptorSetFromBuffer = _0x57a8d9;
    function _0x245c5d(_0x2f0293, _0x33cd04) {
      let _0x5e6118 = _0xd78185.FileDescriptorSet.fromObject(_0x2f0293);
      return _0xf441b4(_0x5e6118, _0x33cd04);
    }
    _0x4fcddb.loadFileDescriptorSetFromObject = _0x245c5d;
    0x0;
    _0x1c53c9.addCommonProtos();
  });
  var v9 = y(_0x2323e0 => {
    Object.defineProperty(_0x2323e0, "__esModule", {
      'value': true
    });
    _0x2323e0.registerChannelzSocket = _0x2323e0.registerChannelzServer = _0x2323e0.registerChannelzSubchannel = _0x2323e0.registerChannelzChannel = _0x2323e0.ChannelzCallTrackerStub = _0x2323e0.ChannelzCallTracker = _0x2323e0.ChannelzChildrenTrackerStub = _0x2323e0.ChannelzChildrenTracker = _0x2323e0.ChannelzTrace = _0x2323e0.ChannelzTraceStub = undefined;
    _0x2323e0.unregisterChannelzRef = _0x12b02d;
    _0x2323e0.getChannelzHandlers = _0x3f441d;
    _0x2323e0.getChannelzServiceDefinition = _0x1ef28b;
    _0x2323e0.setup = _0x50c530;
    var _0x4fee2d = e("net");
    var _0x9f9c1a = Un();
    var _0x4c1f26 = Y2();
    var _0x43248c = G1();
    var _0x565cd5 = I2();
    var _0x2d7d16 = FK();
    var _0x553655 = BK();
    function _0x518961(_0x138f04) {
      return {
        'channel_id': _0x138f04.id,
        'name': _0x138f04.name
      };
    }
    function _0x5a3a5e(_0x43c3e3) {
      return {
        'subchannel_id': _0x43c3e3.id,
        'name': _0x43c3e3.name
      };
    }
    function _0x215419(_0x2841de) {
      return {
        'server_id': _0x2841de.id
      };
    }
    function _0x13d806(_0x49fad5) {
      return {
        'socket_id': _0x49fad5.id,
        'name': _0x49fad5.name
      };
    }
    class _0x402cbc {
      constructor() {
        this.events = [];
        this.creationTimestamp = new Date();
        this.eventsLogged = 0x0;
      }
      ["addTrace"]() {}
      ['getTraceMessage']() {
        return {
          'creation_timestamp': _0x213a05(this.creationTimestamp),
          'num_events_logged': this.eventsLogged,
          'events': []
        };
      }
    }
    _0x2323e0.ChannelzTraceStub = _0x402cbc;
    class _0x1b59d2 {
      constructor() {
        this.events = [];
        this.eventsLogged = 0x0;
        this.creationTimestamp = new Date();
      }
      ['addTrace'](_0xcfe31a, _0x9b0360, _0x1b8d78) {
        let _0x4b56ba = new Date();
        this.events.push({
          'description': _0x9b0360,
          'severity': _0xcfe31a,
          'timestamp': _0x4b56ba,
          'childChannel': (_0x1b8d78 === null || _0x1b8d78 === undefined ? undefined : _0x1b8d78.kind) === "channel" ? _0x1b8d78 : undefined,
          'childSubchannel': (_0x1b8d78 === null || _0x1b8d78 === undefined ? undefined : _0x1b8d78.kind) === "subchannel" ? _0x1b8d78 : undefined
        });
        if (this.events.length >= 64) {
          this.events = this.events.slice(0x20);
        }
        this.eventsLogged += 0x1;
      }
      ["getTraceMessage"]() {
        return {
          'creation_timestamp': _0x213a05(this.creationTimestamp),
          'num_events_logged': this.eventsLogged,
          'events': this.events.map(_0x25080b => {
            return {
              'description': _0x25080b.description,
              'severity': _0x25080b.severity,
              'timestamp': _0x213a05(_0x25080b.timestamp),
              'channel_ref': _0x25080b.childChannel ? _0x518961(_0x25080b.childChannel) : null,
              'subchannel_ref': _0x25080b.childSubchannel ? _0x5a3a5e(_0x25080b.childSubchannel) : null
            };
          })
        };
      }
    }
    _0x2323e0.ChannelzTrace = _0x1b59d2;
    class _0x4e5214 {
      constructor() {
        this.channelChildren = new _0x9f9c1a.OrderedMap();
        this.subchannelChildren = new _0x9f9c1a.OrderedMap();
        this.socketChildren = new _0x9f9c1a.OrderedMap();
        this.trackerMap = {
          channel: this.channelChildren,
          subchannel: this.subchannelChildren,
          socket: this.socketChildren
        };
      }
      ["refChild"](_0x116da2) {
        let _0x38dcbe = this.trackerMap[_0x116da2.kind];
        let _0x46d22e = _0x38dcbe.find(_0x116da2.id);
        if (_0x46d22e.equals(_0x38dcbe.end())) {
          _0x38dcbe.setElement(_0x116da2.id, {
            'ref': _0x116da2,
            'count': 0x1
          }, _0x46d22e);
        } else {
          _0x46d22e.pointer[0x1].count += 0x1;
        }
      }
      ["unrefChild"](_0x5b1235) {
        let _0x367e98 = this.trackerMap[_0x5b1235.kind];
        let _0x3b0d75 = _0x367e98.getElementByKey(_0x5b1235.id);
        if (_0x3b0d75 !== undefined) {
          _0x3b0d75.count -= 0x1;
          if (_0x3b0d75.count === 0x0) {
            _0x367e98.eraseElementByKey(_0x5b1235.id);
          }
        }
      }
      ["getChildLists"]() {
        return {
          'channels': this.channelChildren,
          'subchannels': this.subchannelChildren,
          'sockets': this.socketChildren
        };
      }
    }
    _0x2323e0.ChannelzChildrenTracker = _0x4e5214;
    class _0x4d7002 extends _0x4e5214 {
      ['refChild']() {}
      ["unrefChild"]() {}
    }
    _0x2323e0.ChannelzChildrenTrackerStub = _0x4d7002;
    class _0x1b5f9d {
      constructor() {
        this.callsStarted = 0x0;
        this.callsSucceeded = 0x0;
        this.callsFailed = 0x0;
        this.lastCallStartedTimestamp = null;
      }
      ["addCallStarted"]() {
        this.callsStarted += 0x1;
        this.lastCallStartedTimestamp = new Date();
      }
      ["addCallSucceeded"]() {
        this.callsSucceeded += 0x1;
      }
      ["addCallFailed"]() {
        this.callsFailed += 0x1;
      }
    }
    _0x2323e0.ChannelzCallTracker = _0x1b5f9d;
    class _0xac062b extends _0x1b5f9d {
      ["addCallStarted"]() {}
      ['addCallSucceeded']() {}
      ["addCallFailed"]() {}
    }
    _0x2323e0.ChannelzCallTrackerStub = _0xac062b;
    var _0x32db9d = {
      channel: new _0x9f9c1a.OrderedMap(),
      subchannel: new _0x9f9c1a.OrderedMap(),
      server: new _0x9f9c1a.OrderedMap(),
      socket: new _0x9f9c1a.OrderedMap()
    };
    var _0x52ddcc = _0x4fcd5a => {
      let _0x2659f6 = 0x1;
      function _0x1b7388() {
        return _0x2659f6++;
      }
      let _0x191a1e = _0x32db9d[_0x4fcd5a];
      return (_0x4cfdb9, _0x1144c5, _0x27199b) => {
        let _0x1b42f3 = _0x1b7388();
        let _0x46eff3 = {
          'id': _0x1b42f3,
          'name': _0x4cfdb9,
          'kind': _0x4fcd5a
        };
        if (_0x27199b) {
          _0x191a1e.setElement(_0x1b42f3, {
            'ref': _0x46eff3,
            'getInfo': _0x1144c5
          });
        }
        return _0x46eff3;
      };
    };
    _0x2323e0.registerChannelzChannel = _0x52ddcc("channel");
    _0x2323e0.registerChannelzSubchannel = _0x52ddcc("subchannel");
    _0x2323e0.registerChannelzServer = _0x52ddcc('server');
    _0x2323e0.registerChannelzSocket = _0x52ddcc("socket");
    function _0x12b02d(_0x4a157c) {
      _0x32db9d[_0x4a157c.kind].eraseElementByKey(_0x4a157c.id);
    }
    function _0x4c0907(_0xc6d03c) {
      let _0x352b49 = Number.parseInt(_0xc6d03c, 0x10);
      return [_0x352b49 / 0x100 | 0x0, _0x352b49 % 0x100];
    }
    function _0x4519ca(_0x3a4c1d) {
      if (_0x3a4c1d === '') {
        return [];
      }
      let _0x1042b0 = _0x3a4c1d.split(':').map(_0x39b868 => _0x4c0907(_0x39b868));
      return [].concat(..._0x1042b0);
    }
    function _0x4bcc01(_0xc9b5c8) {
      0x0;
      return _0x4fee2d.isIPv6(_0xc9b5c8) && _0xc9b5c8.toLowerCase().startsWith('::ffff:') && (0x0, _0x4fee2d.isIPv4)(_0xc9b5c8.substring(0x7));
    }
    function _0x3f5d42(_0x5a71c4) {
      return Buffer.from(Uint8Array.from(_0x5a71c4.split('.').map(_0x3e3dd0 => Number.parseInt(_0x3e3dd0))));
    }
    function _0x541a5e(_0x11e349) {
      0x0;
      if (_0x4fee2d.isIPv4(_0x11e349)) {
        return _0x3f5d42(_0x11e349);
      } else {
        if (_0x4bcc01(_0x11e349)) {
          return _0x3f5d42(_0x11e349.substring(0x7));
        } else {
          0x0;
          if (_0x4fee2d.isIPv6(_0x11e349)) {
            let _0x1af2c;
            let _0x95dac0;
            let _0x2290ce = _0x11e349.indexOf('::');
            if (_0x2290ce === -0x1) {
              _0x1af2c = _0x11e349;
              _0x95dac0 = '';
            } else {
              _0x1af2c = _0x11e349.substring(0x0, _0x2290ce);
              _0x95dac0 = _0x11e349.substring(_0x2290ce + 0x2);
            }
            let _0x183445 = Buffer.from(_0x4519ca(_0x1af2c));
            let _0x3ea3a6 = Buffer.from(_0x4519ca(_0x95dac0));
            let _0x109356 = Buffer.alloc(0x10 - _0x183445.length - _0x3ea3a6.length, 0x0);
            return Buffer.concat([_0x183445, _0x109356, _0x3ea3a6]);
          } else {
            return null;
          }
        }
      }
    }
    function _0x2d432f(_0x852890) {
      switch (_0x852890) {
        case _0x4c1f26.ConnectivityState.CONNECTING:
          return {
            'state': 'CONNECTING'
          };
        case _0x4c1f26.ConnectivityState.IDLE:
          return {
            'state': "IDLE"
          };
        case _0x4c1f26.ConnectivityState.READY:
          return {
            'state': 'READY'
          };
        case _0x4c1f26.ConnectivityState.SHUTDOWN:
          return {
            'state': "SHUTDOWN"
          };
        case _0x4c1f26.ConnectivityState.TRANSIENT_FAILURE:
          return {
            'state': "TRANSIENT_FAILURE"
          };
        default:
          return {
            'state': 'UNKNOWN'
          };
      }
    }
    function _0x213a05(_0x4d3874) {
      if (!_0x4d3874) {
        return null;
      }
      let _0x562740 = _0x4d3874.getTime();
      return {
        'seconds': _0x562740 / 0x3e8 | 0x0,
        'nanos': _0x562740 % 0x3e8 * 0xf4240
      };
    }
    function _0x1f361c(_0x4ffd01) {
      let _0x1ae369 = _0x4ffd01.getInfo();
      let _0x10e61b = [];
      let _0x545281 = [];
      _0x1ae369.children.channels.forEach(_0x4fb691 => {
        _0x10e61b.push(_0x518961(_0x4fb691[0x1].ref));
      });
      _0x1ae369.children.subchannels.forEach(_0x8a9a81 => {
        _0x545281.push(_0x5a3a5e(_0x8a9a81[0x1].ref));
      });
      return {
        'ref': _0x518961(_0x4ffd01.ref),
        'data': {
          'target': _0x1ae369.target,
          'state': _0x2d432f(_0x1ae369.state),
          'calls_started': _0x1ae369.callTracker.callsStarted,
          'calls_succeeded': _0x1ae369.callTracker.callsSucceeded,
          'calls_failed': _0x1ae369.callTracker.callsFailed,
          'last_call_started_timestamp': _0x213a05(_0x1ae369.callTracker.lastCallStartedTimestamp),
          'trace': _0x1ae369.trace.getTraceMessage()
        },
        'channel_ref': _0x10e61b,
        'subchannel_ref': _0x545281
      };
    }
    function _0x448438(_0x6f3450, _0x5a3619) {
      let _0x56d9f1 = parseInt(_0x6f3450.request.channel_id, 0xa);
      let _0x25e7b8 = _0x32db9d.channel.getElementByKey(_0x56d9f1);
      if (_0x25e7b8 === undefined) {
        _0x5a3619({
          'code': _0x43248c.Status.NOT_FOUND,
          'details': "No channel data found for id " + _0x56d9f1
        });
        return;
      }
      _0x5a3619(null, {
        'channel': _0x1f361c(_0x25e7b8)
      });
    }
    function _0x3b3cb2(_0x4fec00, _0x2730cc) {
      let _0x1e9b3a = parseInt(_0x4fec00.request.max_results, 0xa) || 0x64;
      let _0x3c0654 = [];
      let _0x384576 = parseInt(_0x4fec00.request.start_channel_id, 0xa);
      let _0x29110a = _0x32db9d.channel;
      let _0x28f244;
      for (_0x28f244 = _0x29110a.lowerBound(_0x384576); !_0x28f244.equals(_0x29110a.end()) && _0x3c0654.length < _0x1e9b3a; _0x28f244 = _0x28f244.next()) {
        _0x3c0654.push(_0x1f361c(_0x28f244.pointer[0x1]));
      }
      _0x2730cc(null, {
        'channel': _0x3c0654,
        'end': _0x28f244.equals(_0x29110a.end())
      });
    }
    function _0xaaf445(_0xe8ecf) {
      let _0x1cccf8 = _0xe8ecf.getInfo();
      let _0x2e0ca1 = [];
      _0x1cccf8.listenerChildren.sockets.forEach(_0x260f4b => {
        _0x2e0ca1.push(_0x13d806(_0x260f4b[0x1].ref));
      });
      return {
        'ref': _0x215419(_0xe8ecf.ref),
        'data': {
          'calls_started': _0x1cccf8.callTracker.callsStarted,
          'calls_succeeded': _0x1cccf8.callTracker.callsSucceeded,
          'calls_failed': _0x1cccf8.callTracker.callsFailed,
          'last_call_started_timestamp': _0x213a05(_0x1cccf8.callTracker.lastCallStartedTimestamp),
          'trace': _0x1cccf8.trace.getTraceMessage()
        },
        'listen_socket': _0x2e0ca1
      };
    }
    function _0x2a0311(_0x437986, _0x4e7cd7) {
      let _0x27e231 = parseInt(_0x437986.request.server_id, 0xa);
      let _0x25de7 = _0x32db9d.server.getElementByKey(_0x27e231);
      if (_0x25de7 === undefined) {
        _0x4e7cd7({
          'code': _0x43248c.Status.NOT_FOUND,
          'details': "No server data found for id " + _0x27e231
        });
        return;
      }
      _0x4e7cd7(null, {
        'server': _0xaaf445(_0x25de7)
      });
    }
    function _0x128bd5(_0x44a96b, _0x87ca03) {
      let _0x576b38 = parseInt(_0x44a96b.request.max_results, 0xa) || 0x64;
      let _0x583ec3 = parseInt(_0x44a96b.request.start_server_id, 0xa);
      let _0x5adb95 = _0x32db9d.server;
      let _0x97450e = [];
      let _0x201776;
      for (_0x201776 = _0x5adb95.lowerBound(_0x583ec3); !_0x201776.equals(_0x5adb95.end()) && _0x97450e.length < _0x576b38; _0x201776 = _0x201776.next()) {
        _0x97450e.push(_0xaaf445(_0x201776.pointer[0x1]));
      }
      _0x87ca03(null, {
        'server': _0x97450e,
        'end': _0x201776.equals(_0x5adb95.end())
      });
    }
    function _0x9b1ad4(_0x3b52ff, _0x7ed1f2) {
      let _0x4a40fe = parseInt(_0x3b52ff.request.subchannel_id, 0xa);
      let _0x49359f = _0x32db9d.subchannel.getElementByKey(_0x4a40fe);
      if (_0x49359f === undefined) {
        _0x7ed1f2({
          'code': _0x43248c.Status.NOT_FOUND,
          'details': "No subchannel data found for id " + _0x4a40fe
        });
        return;
      }
      let _0x36c379 = _0x49359f.getInfo();
      let _0x1707d7 = [];
      _0x36c379.children.sockets.forEach(_0x2e3e8f => {
        _0x1707d7.push(_0x13d806(_0x2e3e8f[0x1].ref));
      });
      let _0x5314c6 = {
        'ref': _0x5a3a5e(_0x49359f.ref),
        'data': {
          'target': _0x36c379.target,
          'state': _0x2d432f(_0x36c379.state),
          'calls_started': _0x36c379.callTracker.callsStarted,
          'calls_succeeded': _0x36c379.callTracker.callsSucceeded,
          'calls_failed': _0x36c379.callTracker.callsFailed,
          'last_call_started_timestamp': _0x213a05(_0x36c379.callTracker.lastCallStartedTimestamp),
          'trace': _0x36c379.trace.getTraceMessage()
        },
        'socket_ref': _0x1707d7
      };
      _0x7ed1f2(null, {
        'subchannel': _0x5314c6
      });
    }
    function _0x43b2db(_0x3662ef) {
      var _0xec4bb5;
      0x0;
      if (_0x565cd5.isTcpSubchannelAddress(_0x3662ef)) {
        return {
          'address': "tcpip_address",
          'tcpip_address': {
            'ip_address': (_0xec4bb5 = _0x541a5e(_0x3662ef.host)) !== null && _0xec4bb5 !== undefined ? _0xec4bb5 : undefined,
            'port': _0x3662ef.port
          }
        };
      } else {
        return {
          'address': "uds_address",
          'uds_address': {
            'filename': _0x3662ef.path
          }
        };
      }
    }
    function _0x199334(_0x4b3bc9, _0x5bf69f) {
      var _0x391a95;
      var _0x4edd41;
      var _0x306397;
      var _0x4151ba;
      var _0x598c8c;
      let _0x29ea8d = parseInt(_0x4b3bc9.request.socket_id, 0xa);
      let _0x2c5759 = _0x32db9d.socket.getElementByKey(_0x29ea8d);
      if (_0x2c5759 === undefined) {
        _0x5bf69f({
          'code': _0x43248c.Status.NOT_FOUND,
          'details': "No socket data found for id " + _0x29ea8d
        });
        return;
      }
      let _0x54286f = _0x2c5759.getInfo();
      let _0x5a2379 = _0x54286f.security ? {
        'model': "tls",
        'tls': {
          'cipher_suite': _0x54286f.security.cipherSuiteStandardName ? "standard_name" : "other_name",
          'standard_name': (_0x391a95 = _0x54286f.security.cipherSuiteStandardName) !== null && _0x391a95 !== undefined ? _0x391a95 : undefined,
          'other_name': (_0x4edd41 = _0x54286f.security.cipherSuiteOtherName) !== null && _0x4edd41 !== undefined ? _0x4edd41 : undefined,
          'local_certificate': (_0x306397 = _0x54286f.security.localCertificate) !== null && _0x306397 !== undefined ? _0x306397 : undefined,
          'remote_certificate': (_0x4151ba = _0x54286f.security.remoteCertificate) !== null && _0x4151ba !== undefined ? _0x4151ba : undefined
        }
      } : null;
      let _0x2f1bad = {
        'ref': _0x13d806(_0x2c5759.ref),
        'local': _0x54286f.localAddress ? _0x43b2db(_0x54286f.localAddress) : null,
        'remote': _0x54286f.remoteAddress ? _0x43b2db(_0x54286f.remoteAddress) : null,
        'remote_name': (_0x598c8c = _0x54286f.remoteName) !== null && _0x598c8c !== undefined ? _0x598c8c : undefined,
        'security': _0x5a2379,
        'data': {
          'keep_alives_sent': _0x54286f.keepAlivesSent,
          'streams_started': _0x54286f.streamsStarted,
          'streams_succeeded': _0x54286f.streamsSucceeded,
          'streams_failed': _0x54286f.streamsFailed,
          'last_local_stream_created_timestamp': _0x213a05(_0x54286f.lastLocalStreamCreatedTimestamp),
          'last_remote_stream_created_timestamp': _0x213a05(_0x54286f.lastRemoteStreamCreatedTimestamp),
          'messages_received': _0x54286f.messagesReceived,
          'messages_sent': _0x54286f.messagesSent,
          'last_message_received_timestamp': _0x213a05(_0x54286f.lastMessageReceivedTimestamp),
          'last_message_sent_timestamp': _0x213a05(_0x54286f.lastMessageSentTimestamp),
          'local_flow_control_window': _0x54286f.localFlowControlWindow ? {
            'value': _0x54286f.localFlowControlWindow
          } : null,
          'remote_flow_control_window': _0x54286f.remoteFlowControlWindow ? {
            'value': _0x54286f.remoteFlowControlWindow
          } : null
        }
      };
      _0x5bf69f(null, {
        'socket': _0x2f1bad
      });
    }
    function _0x47f2b9(_0x157f5b, _0x25578f) {
      let _0x427020 = parseInt(_0x157f5b.request.server_id, 0xa);
      let _0x1e9b80 = _0x32db9d.server.getElementByKey(_0x427020);
      if (_0x1e9b80 === undefined) {
        _0x25578f({
          'code': _0x43248c.Status.NOT_FOUND,
          'details': "No server data found for id " + _0x427020
        });
        return;
      }
      let _0x436a5f = parseInt(_0x157f5b.request.start_socket_id, 0xa);
      let _0x153809 = parseInt(_0x157f5b.request.max_results, 0xa) || 0x64;
      let _0x331f2 = _0x1e9b80.getInfo().sessionChildren.sockets;
      let _0x15941f = [];
      let _0x48a36e;
      for (_0x48a36e = _0x331f2.lowerBound(_0x436a5f); !_0x48a36e.equals(_0x331f2.end()) && _0x15941f.length < _0x153809; _0x48a36e = _0x48a36e.next()) {
        _0x15941f.push(_0x13d806(_0x48a36e.pointer[0x1].ref));
      }
      _0x25578f(null, {
        'socket_ref': _0x15941f,
        'end': _0x48a36e.equals(_0x331f2.end())
      });
    }
    function _0x3f441d() {
      return {
        'GetChannel': _0x448438,
        'GetTopChannels': _0x3b3cb2,
        'GetServer': _0x2a0311,
        'GetServers': _0x128bd5,
        'GetSubchannel': _0x9b1ad4,
        'GetSocket': _0x199334,
        'GetServerSockets': _0x47f2b9
      };
    }
    var _0x35151a = null;
    function _0x1ef28b() {
      if (_0x35151a) {
        return _0x35151a;
      }
      let _0x4fa152 = aK().loadSync;
      let _0x2e87d2 = _0x4fa152("channelz.proto", {
        'keepCase': true,
        'longs': String,
        'enums': String,
        'defaults': true,
        'oneofs': true,
        'includeDirs': ["/home/kali/dev/node_modules/@grpc/grpc-js/build/src/../../proto"]
      });
      0x0;
      _0x35151a = _0x553655.loadPackageDefinition(_0x2e87d2).grpc.channelz.v1.Channelz.service;
      return _0x35151a;
    }
    function _0x50c530() {
      0x0;
      _0x2d7d16.registerAdminService(_0x1ef28b, _0x3f441d);
    }
  });
  var fN = y(_0x2a7bcb => {
    Object.defineProperty(_0x2a7bcb, '__esModule', {
      'value': true
    });
    _0x2a7bcb.getNextCallNumber = _0x1b0c0c;
    var _0x3cb735 = 0x0;
    function _0x1b0c0c() {
      return _0x3cb735++;
    }
  });
  var eL = y(_0x13c538 => {
    Object.defineProperty(_0x13c538, "__esModule", {
      'value': true
    });
    _0x13c538.CompressionAlgorithms = undefined;
    var _0xe556e3;
    (function (_0x48354d) {
      _0x48354d[_0x48354d.identity = 0x0] = "identity";
      _0x48354d[_0x48354d.deflate = 0x1] = "deflate";
      _0x48354d[_0x48354d.gzip = 0x2] = 'gzip';
    })(_0xe556e3 || (_0x13c538.CompressionAlgorithms = _0xe556e3 = {}));
  });
  var OM = y(_0x42e396 => {
    Object.defineProperty(_0x42e396, "__esModule", {
      'value': true
    });
    _0x42e396.BaseFilter = undefined;
    class _0x362d06 {
      async ["sendMetadata"](_0x26317b) {
        return _0x26317b;
      }
      ["receiveMetadata"](_0xaf9f92) {
        return _0xaf9f92;
      }
      async ["sendMessage"](_0x54b6e3) {
        return _0x54b6e3;
      }
      async ["receiveMessage"](_0x1c5edb) {
        return _0x1c5edb;
      }
      ['receiveTrailers'](_0x58ae17) {
        return _0x58ae17;
      }
    }
    _0x42e396.BaseFilter = _0x362d06;
  });
  var YM = y(_0x45236f => {
    Object.defineProperty(_0x45236f, "__esModule", {
      'value': true
    });
    _0x45236f.CompressionFilterFactory = _0x45236f.CompressionFilter = undefined;
    var _0x498732 = e("zlib");
    var _0x5779e7 = eL();
    var _0x194eef = G1();
    var _0x2caa57 = OM();
    var _0x5cc25e = p1();
    var _0xb31c36 = _0x39bc4a => {
      return typeof _0x39bc4a === "number" && typeof _0x5779e7.CompressionAlgorithms[_0x39bc4a] === 'string';
    };
    class _0xdfd4f3 {
      async ["writeMessage"](_0x372e04, _0x1926d3) {
        let _0x326656 = _0x372e04;
        if (_0x1926d3) {
          _0x326656 = await this.compressMessage(_0x326656);
        }
        let _0x6cd3d3 = Buffer.allocUnsafe(_0x326656.length + 0x5);
        _0x6cd3d3.writeUInt8(_0x1926d3 ? 0x1 : 0x0, 0x0);
        _0x6cd3d3.writeUInt32BE(_0x326656.length, 0x1);
        _0x326656.copy(_0x6cd3d3, 0x5);
        return _0x6cd3d3;
      }
      async ['readMessage'](_0x41b49e) {
        let _0x8084de = _0x41b49e.readUInt8(0x0) === 0x1;
        let _0x748ea5 = _0x41b49e.slice(0x5);
        if (_0x8084de) {
          _0x748ea5 = await this.decompressMessage(_0x748ea5);
        }
        return _0x748ea5;
      }
    }
    class _0x1d62a2 extends _0xdfd4f3 {
      async ["compressMessage"](_0x2b8318) {
        return _0x2b8318;
      }
      async ["writeMessage"](_0x2efe7f, _0x5924a6) {
        let _0x47f018 = Buffer.allocUnsafe(_0x2efe7f.length + 0x5);
        _0x47f018.writeUInt8(0x0, 0x0);
        _0x47f018.writeUInt32BE(_0x2efe7f.length, 0x1);
        _0x2efe7f.copy(_0x47f018, 0x5);
        return _0x47f018;
      }
      ["decompressMessage"](_0x122684) {
        return Promise.reject(Error("Received compressed message but \"grpc-encoding\" header was identity"));
      }
    }
    class _0x352e28 extends _0xdfd4f3 {
      constructor(_0x318bb9) {
        super();
        this.maxRecvMessageLength = _0x318bb9;
      }
      ['compressMessage'](_0x598d54) {
        return new Promise((_0x55c51b, _0x448627) => {
          _0x498732.deflate(_0x598d54, (_0x44f777, _0x4b05a1) => {
            if (_0x44f777) {
              _0x448627(_0x44f777);
            } else {
              _0x55c51b(_0x4b05a1);
            }
          });
        });
      }
      ["decompressMessage"](_0x4337a8) {
        return new Promise((_0x201b22, _0xa054ff) => {
          let _0x27de01 = 0x0;
          let _0x189316 = [];
          let _0x100639 = _0x498732.createInflate();
          _0x100639.on('data', _0x5a17db => {
            _0x189316.push(_0x5a17db);
            _0x27de01 += _0x5a17db.byteLength;
            if (this.maxRecvMessageLength !== -0x1 && _0x27de01 > this.maxRecvMessageLength) {
              _0x100639.destroy();
              _0xa054ff({
                'code': _0x194eef.Status.RESOURCE_EXHAUSTED,
                'details': "Received message that decompresses to a size larger than " + this.maxRecvMessageLength
              });
            }
          });
          _0x100639.on("end", () => {
            _0x201b22(Buffer.concat(_0x189316));
          });
          _0x100639.write(_0x4337a8);
          _0x100639.end();
        });
      }
    }
    class _0x3a2a9d extends _0xdfd4f3 {
      constructor(_0xc9e068) {
        super();
        this.maxRecvMessageLength = _0xc9e068;
      }
      ["compressMessage"](_0x42e2a5) {
        return new Promise((_0x4b0a93, _0x34e7d7) => {
          _0x498732.gzip(_0x42e2a5, (_0x23d074, _0x426a8b) => {
            if (_0x23d074) {
              _0x34e7d7(_0x23d074);
            } else {
              _0x4b0a93(_0x426a8b);
            }
          });
        });
      }
      ["decompressMessage"](_0x1fa524) {
        return new Promise((_0x1eb96b, _0x1f4221) => {
          let _0x4576bb = 0x0;
          let _0x5ab874 = [];
          let _0x49f12e = _0x498732.createGunzip();
          _0x49f12e.on('data', _0x694aef => {
            _0x5ab874.push(_0x694aef);
            _0x4576bb += _0x694aef.byteLength;
            if (this.maxRecvMessageLength !== -0x1 && _0x4576bb > this.maxRecvMessageLength) {
              _0x49f12e.destroy();
              _0x1f4221({
                'code': _0x194eef.Status.RESOURCE_EXHAUSTED,
                'details': "Received message that decompresses to a size larger than " + this.maxRecvMessageLength
              });
            }
          });
          _0x49f12e.on("end", () => {
            _0x1eb96b(Buffer.concat(_0x5ab874));
          });
          _0x49f12e.write(_0x1fa524);
          _0x49f12e.end();
        });
      }
    }
    class _0x4663a0 extends _0xdfd4f3 {
      constructor(_0x54fe03) {
        super();
        this.compressionName = _0x54fe03;
      }
      ["compressMessage"](_0x1d189d) {
        return Promise.reject(Error("Received message compressed with unsupported compression method " + this.compressionName));
      }
      ["decompressMessage"](_0x41d631) {
        return Promise.reject(Error("Compression method not supported: " + this.compressionName));
      }
    }
    function _0x1fac9a(_0x300fba, _0x5b6993) {
      switch (_0x300fba) {
        case "identity":
          return new _0x1d62a2();
        case "deflate":
          return new _0x352e28(_0x5b6993);
        case "gzip":
          return new _0x3a2a9d(_0x5b6993);
        default:
          return new _0x4663a0(_0x300fba);
      }
    }
    class _0x4ab36a extends _0x2caa57.BaseFilter {
      constructor(_0x1f6e84, _0x50102e) {
        var _0x5c8e3c;
        var _0x457251;
        var _0x2d0f32;
        super();
        this.sharedFilterConfig = _0x50102e;
        this.sendCompression = new _0x1d62a2();
        this.receiveCompression = new _0x1d62a2();
        this.currentCompressionAlgorithm = 'identity';
        let _0x48c0c6 = _0x1f6e84["grpc.default_compression_algorithm"];
        this.maxReceiveMessageLength = (_0x5c8e3c = _0x1f6e84["grpc.max_receive_message_length"]) !== null && _0x5c8e3c !== undefined ? _0x5c8e3c : _0x194eef.DEFAULT_MAX_RECEIVE_MESSAGE_LENGTH;
        this.maxSendMessageLength = (_0x457251 = _0x1f6e84["grpc.max_send_message_length"]) !== null && _0x457251 !== undefined ? _0x457251 : _0x194eef.DEFAULT_MAX_SEND_MESSAGE_LENGTH;
        if (_0x48c0c6 !== undefined) {
          if (_0xb31c36(_0x48c0c6)) {
            let _0x3740fe = _0x5779e7.CompressionAlgorithms[_0x48c0c6];
            let _0x280ed7 = (_0x2d0f32 = _0x50102e.serverSupportedEncodingHeader) === null || _0x2d0f32 === undefined ? undefined : _0x2d0f32.split(',');
            if (!_0x280ed7 || _0x280ed7.includes(_0x3740fe)) {
              this.currentCompressionAlgorithm = _0x3740fe;
              this.sendCompression = _0x1fac9a(this.currentCompressionAlgorithm, -0x1);
            }
          } else {
            _0x5cc25e.log(_0x194eef.LogVerbosity.ERROR, "Invalid value provided for grpc.default_compression_algorithm option: " + _0x48c0c6);
          }
        }
      }
      async ["sendMetadata"](_0x1b32c7) {
        let _0x5109fe = await _0x1b32c7;
        _0x5109fe.set('grpc-accept-encoding', 'identity,deflate,gzip');
        _0x5109fe.set("accept-encoding", "identity");
        if (this.currentCompressionAlgorithm === "identity") {
          _0x5109fe.remove('grpc-encoding');
        } else {
          _0x5109fe.set("grpc-encoding", this.currentCompressionAlgorithm);
        }
        return _0x5109fe;
      }
      ["receiveMetadata"](_0x300cfa) {
        let _0x11ef38 = _0x300cfa.get("grpc-encoding");
        if (_0x11ef38.length > 0x0) {
          let _0x1f43f6 = _0x11ef38[0x0];
          if (typeof _0x1f43f6 === "string") {
            this.receiveCompression = _0x1fac9a(_0x1f43f6, this.maxReceiveMessageLength);
          }
        }
        _0x300cfa.remove("grpc-encoding");
        let _0x3e3973 = _0x300cfa.get("grpc-accept-encoding")[0x0];
        if (_0x3e3973) {
          this.sharedFilterConfig.serverSupportedEncodingHeader = _0x3e3973;
          if (!_0x3e3973.split(',').includes(this.currentCompressionAlgorithm)) {
            this.sendCompression = new _0x1d62a2();
            this.currentCompressionAlgorithm = "identity";
          }
        }
        _0x300cfa.remove("grpc-accept-encoding");
        return _0x300cfa;
      }
      async ["sendMessage"](_0x205f1a) {
        var _0x246780;
        let _0x46ea79 = await _0x205f1a;
        if (this.maxSendMessageLength !== -0x1 && _0x46ea79.message.length > this.maxSendMessageLength) {
          throw {
            'code': _0x194eef.Status.RESOURCE_EXHAUSTED,
            'details': "Attempted to send message with a size larger than " + this.maxSendMessageLength
          };
        }
        let _0x178b3a;
        if (this.sendCompression instanceof _0x1d62a2) {
          _0x178b3a = false;
        } else {
          _0x178b3a = (((_0x246780 = _0x46ea79.flags) !== null && _0x246780 !== undefined ? _0x246780 : 0x0) & 0x2) === 0x0;
        }
        return {
          'message': await this.sendCompression.writeMessage(_0x46ea79.message, _0x178b3a),
          'flags': _0x46ea79.flags
        };
      }
      async ["receiveMessage"](_0x39bbc4) {
        return this.receiveCompression.readMessage(await _0x39bbc4);
      }
    }
    _0x45236f.CompressionFilter = _0x4ab36a;
    class _0x37c2a0 {
      constructor(_0x1feede, _0x15e444) {
        this.options = _0x15e444;
        this.sharedFilterConfig = {};
      }
      ['createFilter']() {
        return new _0x4ab36a(this.options, this.sharedFilterConfig);
      }
    }
    _0x45236f.CompressionFilterFactory = _0x37c2a0;
  });
  var eX = y(_0x5f5c5d => {
    Object.defineProperty(_0x5f5c5d, "__esModule", {
      'value': true
    });
    _0x5f5c5d.restrictControlPlaneStatusCode = _0x48bca4;
    var _0x47564f = G1();
    var _0x4d30fd = [_0x47564f.Status.OK, _0x47564f.Status.INVALID_ARGUMENT, _0x47564f.Status.NOT_FOUND, _0x47564f.Status.ALREADY_EXISTS, _0x47564f.Status.FAILED_PRECONDITION, _0x47564f.Status.ABORTED, _0x47564f.Status.OUT_OF_RANGE, _0x47564f.Status.DATA_LOSS];
    function _0x48bca4(_0xd77f20, _0x140aca) {
      if (_0x4d30fd.includes(_0xd77f20)) {
        return {
          'code': _0x47564f.Status.INTERNAL,
          'details': "Invalid status from control plane: " + _0xd77f20 + " " + _0x47564f.Status[_0xd77f20] + " " + _0x140aca
        };
      } else {
        return {
          'code': _0xd77f20,
          'details': _0x140aca
        };
      }
    }
  });
  var AQ = y(_0x3e3878 => {
    Object.defineProperty(_0x3e3878, "__esModule", {
      'value': true
    });
    _0x3e3878.minDeadline = _0x50d814;
    _0x3e3878.getDeadlineTimeoutString = _0x9b64bb;
    _0x3e3878.getRelativeTimeout = _0x212e25;
    _0x3e3878.deadlineToString = _0x3ff27d;
    _0x3e3878.formatDateDifference = _0x341bc9;
    function _0x50d814(..._0x56c7ac) {
      let _0x39e030 = Infinity;
      for (let _0x26b179 of _0x56c7ac) {
        let _0x19c9b0 = _0x26b179 instanceof Date ? _0x26b179.getTime() : _0x26b179;
        if (_0x19c9b0 < _0x39e030) {
          _0x39e030 = _0x19c9b0;
        }
      }
      return _0x39e030;
    }
    var _0x1d9380 = [['m', 0x1], ['S', 0x3e8], ['M', 0xea60], ['H', 0x36ee80]];
    function _0x9b64bb(_0x113c64) {
      let _0x11fc28 = new Date().getTime();
      if (_0x113c64 instanceof Date) {
        _0x113c64 = _0x113c64.getTime();
      }
      let _0x5ef9ac = Math.max(_0x113c64 - _0x11fc28, 0x0);
      for (let [_0x10dda3, _0x86397] of _0x1d9380) {
        let _0x2742bd = _0x5ef9ac / _0x86397;
        if (_0x2742bd < 0x5f5e100) {
          return String(Math.ceil(_0x2742bd)) + _0x10dda3;
        }
      }
      throw Error("Deadline is too far in the future");
    }
    function _0x212e25(_0x5a847a) {
      let _0x5a6ce6 = _0x5a847a instanceof Date ? _0x5a847a.getTime() : _0x5a847a;
      let _0x1124a8 = new Date().getTime();
      let _0x346886 = _0x5a6ce6 - _0x1124a8;
      if (_0x346886 < 0x0) {
        return 0x0;
      } else {
        if (_0x346886 > 0x7fffffff) {
          return Infinity;
        } else {
          return _0x346886;
        }
      }
    }
    function _0x3ff27d(_0x1e2951) {
      if (_0x1e2951 instanceof Date) {
        return _0x1e2951.toISOString();
      } else {
        let _0x343698 = new Date(_0x1e2951);
        if (Number.isNaN(_0x343698.getTime())) {
          return '' + _0x1e2951;
        } else {
          return _0x343698.toISOString();
        }
      }
    }
    function _0x341bc9(_0x5df930, _0x55b840) {
      return ((_0x55b840.getTime() - _0x5df930.getTime()) / 0x3e8).toFixed(0x3) + 's';
    }
  });
  var JN = y(_0x21ab26 => {
    Object.defineProperty(_0x21ab26, "__esModule", {
      'value': true
    });
    _0x21ab26.FilterStackFactory = _0x21ab26.FilterStack = undefined;
    class _0x2a3793 {
      constructor(_0x503a49) {
        this.filters = _0x503a49;
      }
      ["sendMetadata"](_0x151805) {
        let _0x289627 = _0x151805;
        for (let _0x5516c0 = 0x0; _0x5516c0 < this.filters.length; _0x5516c0++) {
          _0x289627 = this.filters[_0x5516c0].sendMetadata(_0x289627);
        }
        return _0x289627;
      }
      ["receiveMetadata"](_0x3285f7) {
        let _0x139c1e = _0x3285f7;
        for (let _0x3f0546 = this.filters.length - 0x1; _0x3f0546 >= 0x0; _0x3f0546--) {
          _0x139c1e = this.filters[_0x3f0546].receiveMetadata(_0x139c1e);
        }
        return _0x139c1e;
      }
      ["sendMessage"](_0xb0c0a5) {
        let _0x321f3b = _0xb0c0a5;
        for (let _0x9a4692 = 0x0; _0x9a4692 < this.filters.length; _0x9a4692++) {
          _0x321f3b = this.filters[_0x9a4692].sendMessage(_0x321f3b);
        }
        return _0x321f3b;
      }
      ["receiveMessage"](_0x3ff963) {
        let _0x2d8626 = _0x3ff963;
        for (let _0x51e742 = this.filters.length - 0x1; _0x51e742 >= 0x0; _0x51e742--) {
          _0x2d8626 = this.filters[_0x51e742].receiveMessage(_0x2d8626);
        }
        return _0x2d8626;
      }
      ["receiveTrailers"](_0x402f88) {
        let _0x4e24c8 = _0x402f88;
        for (let _0x6c0b6d = this.filters.length - 0x1; _0x6c0b6d >= 0x0; _0x6c0b6d--) {
          _0x4e24c8 = this.filters[_0x6c0b6d].receiveTrailers(_0x4e24c8);
        }
        return _0x4e24c8;
      }
      ['push'](_0x31f454) {
        this.filters.unshift(..._0x31f454);
      }
      ["getFilters"]() {
        return this.filters;
      }
    }
    _0x21ab26.FilterStack = _0x2a3793;
    class _0x4ab517 {
      constructor(_0x5c9d37) {
        this.factories = _0x5c9d37;
      }
      ['push'](_0x32a648) {
        this.factories.unshift(..._0x32a648);
      }
      ['clone']() {
        return new _0x4ab517([...this.factories]);
      }
      ["createFilter"]() {
        return new _0x2a3793(this.factories.map(_0x194676 => _0x194676.createFilter()));
      }
    }
    _0x21ab26.FilterStackFactory = _0x4ab517;
  });
  var Sp = y(_0x31cdc4 => {
    Object.defineProperty(_0x31cdc4, "__esModule", {
      'value': true
    });
    _0x31cdc4.SingleSubchannelChannel = undefined;
    var _0x1f5cf6 = fN();
    var _0xeb6f40 = v9();
    var _0x245a18 = YM();
    var _0x46198b = Y2();
    var _0x2366b9 = G1();
    var _0x127c5c = eX();
    var _0x3a53e6 = AQ();
    var _0x4f5f00 = JN();
    var _0x3161c4 = aO();
    var _0x5698f3 = hf();
    var _0xb4478 = f2();
    class _0x1cbd83 {
      constructor(_0x51bea2, _0x392121, _0x2a9401, _0x45b01e, _0x4cb463) {
        var _0x524f09;
        var _0x2e14e0;
        this.subchannel = _0x51bea2;
        this.method = _0x392121;
        this.options = _0x45b01e;
        this.callNumber = _0x4cb463;
        this.childCall = null;
        this.pendingMessage = null;
        this.readPending = false;
        this.halfClosePending = false;
        this.pendingStatus = null;
        this.readFilterPending = false;
        this.writeFilterPending = false;
        let _0x2c710d = this.method.split('/');
        let _0x3414c3 = '';
        if (_0x2c710d.length >= 0x2) {
          _0x3414c3 = _0x2c710d[0x1];
        }
        0x0;
        let _0xeceda6 = (_0x2e14e0 = (_0x524f09 = _0xb4478.splitHostPort(this.options.host)) === null || _0x524f09 === undefined ? undefined : _0x524f09.host) !== null && _0x2e14e0 !== undefined ? _0x2e14e0 : 'localhost';
        this.serviceUrl = "https://" + _0xeceda6 + '/' + _0x3414c3;
        0x0;
        let _0xc9305 = _0x3a53e6.getRelativeTimeout(_0x45b01e.deadline);
        if (_0xc9305 !== Infinity) {
          if (_0xc9305 <= 0x0) {
            this.cancelWithStatus(_0x2366b9.Status.DEADLINE_EXCEEDED, "Deadline exceeded");
          } else {
            setTimeout(() => {
              this.cancelWithStatus(_0x2366b9.Status.DEADLINE_EXCEEDED, "Deadline exceeded");
            }, _0xc9305);
          }
        }
        this.filterStack = _0x2a9401.createFilter();
      }
      ['cancelWithStatus'](_0x49f414, _0x5b50ab) {
        if (this.childCall) {
          this.childCall.cancelWithStatus(_0x49f414, _0x5b50ab);
        } else {
          this.pendingStatus = {
            'code': _0x49f414,
            'details': _0x5b50ab,
            'metadata': new _0x3161c4.Metadata()
          };
        }
      }
      ['getPeer']() {
        var _0x240393;
        var _0x494fed;
        return (_0x494fed = (_0x240393 = this.childCall) === null || _0x240393 === undefined ? undefined : _0x240393.getPeer()) !== null && _0x494fed !== undefined ? _0x494fed : this.subchannel.getAddress();
      }
      async ['start'](_0x59712a, _0xe3c8e4) {
        if (this.pendingStatus) {
          _0xe3c8e4.onReceiveStatus(this.pendingStatus);
          return;
        }
        if (this.subchannel.getConnectivityState() !== _0x46198b.ConnectivityState.READY) {
          _0xe3c8e4.onReceiveStatus({
            'code': _0x2366b9.Status.UNAVAILABLE,
            'details': "Subchannel not ready",
            'metadata': new _0x3161c4.Metadata()
          });
          return;
        }
        let _0x496a1e = await this.filterStack.sendMetadata(Promise.resolve(_0x59712a));
        let _0x3bc3ba;
        try {
          _0x3bc3ba = await this.subchannel.getCallCredentials().generateMetadata({
            'method_name': this.method,
            'service_url': this.serviceUrl
          });
        } catch (_0x31cd04) {
          0x0;
          let {
            code: _0x1d55c5,
            details: _0x315f44
          } = _0x127c5c.restrictControlPlaneStatusCode(typeof _0x31cd04.code === "number" ? _0x31cd04.code : _0x2366b9.Status.UNKNOWN, "Getting metadata from plugin failed with error: " + _0x31cd04.message);
          _0xe3c8e4.onReceiveStatus({
            'code': _0x1d55c5,
            'details': _0x315f44,
            'metadata': new _0x3161c4.Metadata()
          });
          return;
        }
        _0x3bc3ba.merge(_0x496a1e);
        let _0x895b52 = {
          'onReceiveMetadata': async _0x2af8ab => {
            _0xe3c8e4.onReceiveMetadata(await this.filterStack.receiveMetadata(_0x2af8ab));
          },
          'onReceiveMessage': async _0x383697 => {
            this.readFilterPending = true;
            let _0x568c31 = await this.filterStack.receiveMessage(_0x383697);
            this.readFilterPending = false;
            _0xe3c8e4.onReceiveMessage(_0x568c31);
            if (this.pendingStatus) {
              _0xe3c8e4.onReceiveStatus(this.pendingStatus);
            }
          },
          'onReceiveStatus': async _0x5eab67 => {
            let _0x4cc5f7 = await this.filterStack.receiveTrailers(_0x5eab67);
            if (this.readFilterPending) {
              this.pendingStatus = _0x4cc5f7;
            } else {
              _0xe3c8e4.onReceiveStatus(_0x4cc5f7);
            }
          }
        };
        this.childCall = this.subchannel.createCall(_0x3bc3ba, this.options.host, this.method, _0x895b52);
        if (this.readPending) {
          this.childCall.startRead();
        }
        if (this.pendingMessage) {
          this.childCall.sendMessageWithContext(this.pendingMessage.context, this.pendingMessage.message);
        }
        if (this.halfClosePending && !this.writeFilterPending) {
          this.childCall.halfClose();
        }
      }
      async ['sendMessageWithContext'](_0x33e6f4, _0x277c8d) {
        this.writeFilterPending = true;
        let _0x4461f8 = await this.filterStack.sendMessage(Promise.resolve({
          'message': _0x277c8d,
          'flags': _0x33e6f4.flags
        }));
        this.writeFilterPending = false;
        if (this.childCall) {
          this.childCall.sendMessageWithContext(_0x33e6f4, _0x4461f8.message);
          if (this.halfClosePending) {
            this.childCall.halfClose();
          }
        } else {
          this.pendingMessage = {
            'context': _0x33e6f4,
            'message': _0x4461f8.message
          };
        }
      }
      ["startRead"]() {
        if (this.childCall) {
          this.childCall.startRead();
        } else {
          this.readPending = true;
        }
      }
      ['halfClose']() {
        if (this.childCall && !this.writeFilterPending) {
          this.childCall.halfClose();
        } else {
          this.halfClosePending = true;
        }
      }
      ["getCallNumber"]() {
        return this.callNumber;
      }
      ["setCredentials"](_0x43e80f) {
        throw Error("Method not implemented.");
      }
      ["getAuthContext"]() {
        if (this.childCall) {
          return this.childCall.getAuthContext();
        } else {
          return null;
        }
      }
    }
    class _0x113e97 {
      constructor(_0x225db5, _0x2a6577, _0x3c2fcd) {
        this.subchannel = _0x225db5;
        this.target = _0x2a6577;
        this.channelzEnabled = false;
        this.channelzTrace = new _0xeb6f40.ChannelzTrace();
        this.callTracker = new _0xeb6f40.ChannelzCallTracker();
        this.childrenTracker = new _0xeb6f40.ChannelzChildrenTracker();
        this.channelzEnabled = _0x3c2fcd["grpc.enable_channelz"] !== 0x0;
        0x0;
        0x0;
        this.channelzRef = _0xeb6f40.registerChannelzChannel(_0xb4478.uriToString(_0x2a6577), () => ({
          'target': (0x0, _0xb4478.uriToString)(_0x2a6577) + " (" + _0x225db5.getAddress() + ')',
          'state': this.subchannel.getConnectivityState(),
          'trace': this.channelzTrace,
          'callTracker': this.callTracker,
          'children': this.childrenTracker.getChildLists()
        }), this.channelzEnabled);
        if (this.channelzEnabled) {
          this.childrenTracker.refChild(_0x225db5.getChannelzRef());
        }
        this.filterStackFactory = new _0x4f5f00.FilterStackFactory([new _0x245a18.CompressionFilterFactory(this, _0x3c2fcd)]);
      }
      ["close"]() {
        if (this.channelzEnabled) {
          this.childrenTracker.unrefChild(this.subchannel.getChannelzRef());
        }
        0x0;
        _0xeb6f40.unregisterChannelzRef(this.channelzRef);
      }
      ["getTarget"]() {
        0x0;
        return _0xb4478.uriToString(this.target);
      }
      ["getConnectivityState"](_0x109a0e) {
        throw Error("Method not implemented.");
      }
      ['watchConnectivityState'](_0x27d159, _0x3e46d3, _0x566b2) {
        throw Error("Method not implemented.");
      }
      ["getChannelzRef"]() {
        return this.channelzRef;
      }
      ["createCall"](_0x450569, _0x5de6ce) {
        0x0;
        let _0x5f23d2 = {
          'deadline': _0x5de6ce,
          'host': _0x5698f3.getDefaultAuthority(this.target),
          'flags': _0x2366b9.Propagate.DEFAULTS,
          'parentCall': null
        };
        0x0;
        return new _0x1cbd83(this.subchannel, _0x450569, this.filterStackFactory, _0x5f23d2, _0x1f5cf6.getNextCallNumber());
      }
    }
    _0x31cdc4.SingleSubchannelChannel = _0x113e97;
  });
  var vp = y(_0x1966a0 => {
    Object.defineProperty(_0x1966a0, "__esModule", {
      'value': true
    });
    _0x1966a0.Subchannel = undefined;
    var _0x3de820 = Y2();
    var _0x1699da = QQ();
    var _0xfe1d23 = p1();
    var _0x362840 = G1();
    var _0x163c5a = f2();
    var _0x54204a = I2();
    var _0xae03e2 = v9();
    var _0x399f32 = Sp();
    class _0x5921f0 {
      constructor(_0x44cef0, _0x5b4aa, _0x25a256, _0x21572d, _0x3ce2b4) {
        var _0x377139;
        this.channelTarget = _0x44cef0;
        this.subchannelAddress = _0x5b4aa;
        this.options = _0x25a256;
        this.connector = _0x3ce2b4;
        this.connectivityState = _0x3de820.ConnectivityState.IDLE;
        this.transport = null;
        this.continueConnecting = false;
        this.stateListeners = new Set();
        this.refcount = 0x0;
        this.channelzEnabled = true;
        this.dataProducers = new Map();
        this.subchannelChannel = null;
        let _0x241f6e = {
          'initialDelay': _0x25a256["grpc.initial_reconnect_backoff_ms"],
          'maxDelay': _0x25a256["grpc.max_reconnect_backoff_ms"]
        };
        this.backoffTimeout = new _0x1699da.BackoffTimeout(() => {
          this.handleBackoffTimer();
        }, _0x241f6e);
        this.backoffTimeout.unref();
        0x0;
        this.subchannelAddressString = _0x54204a.subchannelAddressToString(_0x5b4aa);
        this.keepaliveTime = (_0x377139 = _0x25a256["grpc.keepalive_time_ms"]) !== null && _0x377139 !== undefined ? _0x377139 : -0x1;
        if (_0x25a256['grpc.enable_channelz'] === 0x0) {
          this.channelzEnabled = false;
          this.channelzTrace = new _0xae03e2.ChannelzTraceStub();
          this.callTracker = new _0xae03e2.ChannelzCallTrackerStub();
          this.childrenTracker = new _0xae03e2.ChannelzChildrenTrackerStub();
          this.streamTracker = new _0xae03e2.ChannelzCallTrackerStub();
        } else {
          this.channelzTrace = new _0xae03e2.ChannelzTrace();
          this.callTracker = new _0xae03e2.ChannelzCallTracker();
          this.childrenTracker = new _0xae03e2.ChannelzChildrenTracker();
          this.streamTracker = new _0xae03e2.ChannelzCallTracker();
        }
        0x0;
        this.channelzRef = _0xae03e2.registerChannelzSubchannel(this.subchannelAddressString, () => this.getChannelzInfo(), this.channelzEnabled);
        this.channelzTrace.addTrace("CT_INFO", "Subchannel created");
        this.trace("Subchannel constructed with options " + JSON.stringify(_0x25a256, undefined, 0x2));
        this.secureConnector = _0x21572d._createSecureConnector(_0x44cef0, _0x25a256);
      }
      ["getChannelzInfo"]() {
        return {
          'state': this.connectivityState,
          'trace': this.channelzTrace,
          'callTracker': this.callTracker,
          'children': this.childrenTracker.getChildLists(),
          'target': this.subchannelAddressString
        };
      }
      ['trace'](_0x3a8aec) {
        _0xfe1d23.trace(_0x362840.LogVerbosity.DEBUG, "subchannel", '(' + this.channelzRef.id + ") " + this.subchannelAddressString + " " + _0x3a8aec);
      }
      ['refTrace'](_0x3dc6c3) {
        _0xfe1d23.trace(_0x362840.LogVerbosity.DEBUG, "subchannel_refcount", '(' + this.channelzRef.id + ") " + this.subchannelAddressString + " " + _0x3dc6c3);
      }
      ['handleBackoffTimer']() {
        if (this.continueConnecting) {
          this.transitionToState([_0x3de820.ConnectivityState.TRANSIENT_FAILURE], _0x3de820.ConnectivityState.CONNECTING);
        } else {
          this.transitionToState([_0x3de820.ConnectivityState.TRANSIENT_FAILURE], _0x3de820.ConnectivityState.IDLE);
        }
      }
      ['startBackoff']() {
        this.backoffTimeout.runOnce();
      }
      ["stopBackoff"]() {
        this.backoffTimeout.stop();
        this.backoffTimeout.reset();
      }
      ["startConnectingInternal"]() {
        let _0x403970 = this.options;
        if (_0x403970["grpc.keepalive_time_ms"]) {
          let _0x3da48e = Math.min(this.keepaliveTime, 0x7fffffff);
          _0x403970 = Object.assign(Object.assign({}, _0x403970), {
            'grpc.keepalive_time_ms': _0x3da48e
          });
        }
        this.connector.connect(this.subchannelAddress, this.secureConnector, _0x403970).then(_0x51286c => {
          if (this.transitionToState([_0x3de820.ConnectivityState.CONNECTING], _0x3de820.ConnectivityState.READY)) {
            this.transport = _0x51286c;
            if (this.channelzEnabled) {
              this.childrenTracker.refChild(_0x51286c.getChannelzRef());
            }
            _0x51286c.addDisconnectListener(_0x295fc0 => {
              this.transitionToState([_0x3de820.ConnectivityState.READY], _0x3de820.ConnectivityState.IDLE);
              if (_0x295fc0 && this.keepaliveTime > 0x0) {
                this.keepaliveTime *= 0x2;
                0x0;
                _0xfe1d23.log(_0x362840.LogVerbosity.ERROR, "Connection to " + _0x163c5a.uriToString(this.channelTarget) + " at " + this.subchannelAddressString + " rejected by server because of excess pings. Increasing ping interval to " + this.keepaliveTime + " ms");
              }
            });
          } else {
            _0x51286c.shutdown();
          }
        }, _0x229eb4 => {
          this.transitionToState([_0x3de820.ConnectivityState.CONNECTING], _0x3de820.ConnectivityState.TRANSIENT_FAILURE, '' + _0x229eb4);
        });
      }
      ["transitionToState"](_0x360e8b, _0x5abea3, _0x5c2ac3) {
        var _0xf851c7;
        var _0x25b676;
        if (_0x360e8b.indexOf(this.connectivityState) === -0x1) {
          return false;
        }
        if (_0x5c2ac3) {
          this.trace(_0x3de820.ConnectivityState[this.connectivityState] + " -> " + _0x3de820.ConnectivityState[_0x5abea3] + " with error \"" + _0x5c2ac3 + "\"");
        } else {
          this.trace(_0x3de820.ConnectivityState[this.connectivityState] + " -> " + _0x3de820.ConnectivityState[_0x5abea3]);
        }
        if (this.channelzEnabled) {
          this.channelzTrace.addTrace('CT_INFO', "Connectivity state change to " + _0x3de820.ConnectivityState[_0x5abea3]);
        }
        let _0x4a9915 = this.connectivityState;
        this.connectivityState = _0x5abea3;
        switch (_0x5abea3) {
          case _0x3de820.ConnectivityState.READY:
            this.stopBackoff();
            break;
          case _0x3de820.ConnectivityState.CONNECTING:
            this.startBackoff();
            this.startConnectingInternal();
            this.continueConnecting = false;
            break;
          case _0x3de820.ConnectivityState.TRANSIENT_FAILURE:
            if (this.channelzEnabled && this.transport) {
              this.childrenTracker.unrefChild(this.transport.getChannelzRef());
            }
            if (!((_0xf851c7 = this.transport) === null || _0xf851c7 === undefined)) {
              _0xf851c7.shutdown();
            }
            this.transport = null;
            if (!this.backoffTimeout.isRunning()) {
              process.nextTick(() => {
                this.handleBackoffTimer();
              });
            }
            break;
          case _0x3de820.ConnectivityState.IDLE:
            if (this.channelzEnabled && this.transport) {
              this.childrenTracker.unrefChild(this.transport.getChannelzRef());
            }
            if (!((_0x25b676 = this.transport) === null || _0x25b676 === undefined)) {
              _0x25b676.shutdown();
            }
            this.transport = null;
            break;
          default:
            throw Error("Invalid state: unknown ConnectivityState " + _0x5abea3);
        }
        for (let _0x34f9f3 of this.stateListeners) _0x34f9f3(this, _0x4a9915, _0x5abea3, this.keepaliveTime, _0x5c2ac3);
        return true;
      }
      ["ref"]() {
        this.refTrace("refcount " + this.refcount + " -> " + (this.refcount + 0x1));
        this.refcount += 0x1;
      }
      ["unref"]() {
        this.refTrace("refcount " + this.refcount + " -> " + (this.refcount - 0x1));
        this.refcount -= 0x1;
        if (this.refcount === 0x0) {
          this.channelzTrace.addTrace("CT_INFO", "Shutting down");
          0x0;
          _0xae03e2.unregisterChannelzRef(this.channelzRef);
          this.secureConnector.destroy();
          process.nextTick(() => {
            this.transitionToState([_0x3de820.ConnectivityState.CONNECTING, _0x3de820.ConnectivityState.READY], _0x3de820.ConnectivityState.IDLE);
          });
        }
      }
      ["unrefIfOneRef"]() {
        if (this.refcount === 0x1) {
          this.unref();
          return true;
        }
        return false;
      }
      ["createCall"](_0x280eb8, _0x3197ff, _0x55e21b, _0x135647) {
        if (!this.transport) {
          throw Error("Cannot create call, subchannel not READY");
        }
        let _0x106f4d;
        if (this.channelzEnabled) {
          this.callTracker.addCallStarted();
          this.streamTracker.addCallStarted();
          _0x106f4d = {
            'onCallEnd': _0x504b60 => {
              if (_0x504b60.code === _0x362840.Status.OK) {
                this.callTracker.addCallSucceeded();
              } else {
                this.callTracker.addCallFailed();
              }
            }
          };
        } else {
          _0x106f4d = {};
        }
        return this.transport.createCall(_0x280eb8, _0x3197ff, _0x55e21b, _0x135647, _0x106f4d);
      }
      ["startConnecting"]() {
        process.nextTick(() => {
          if (!this.transitionToState([_0x3de820.ConnectivityState.IDLE], _0x3de820.ConnectivityState.CONNECTING)) {
            if (this.connectivityState === _0x3de820.ConnectivityState.TRANSIENT_FAILURE) {
              this.continueConnecting = true;
            }
          }
        });
      }
      ["getConnectivityState"]() {
        return this.connectivityState;
      }
      ['addConnectivityStateListener'](_0x4477f5) {
        this.stateListeners.add(_0x4477f5);
      }
      ["removeConnectivityStateListener"](_0xf097fe) {
        this.stateListeners["delete"](_0xf097fe);
      }
      ["resetBackoff"]() {
        process.nextTick(() => {
          this.backoffTimeout.reset();
          this.transitionToState([_0x3de820.ConnectivityState.TRANSIENT_FAILURE], _0x3de820.ConnectivityState.CONNECTING);
        });
      }
      ['getAddress']() {
        return this.subchannelAddressString;
      }
      ["getChannelzRef"]() {
        return this.channelzRef;
      }
      ["isHealthy"]() {
        return true;
      }
      ["addHealthStateWatcher"](_0x4cec5b) {}
      ['removeHealthStateWatcher'](_0x4d2a3f) {}
      ["getRealSubchannel"]() {
        return this;
      }
      ["realSubchannelEquals"](_0x19f46c) {
        return _0x19f46c.getRealSubchannel() === this;
      }
      ["throttleKeepalive"](_0x55888b) {
        if (_0x55888b > this.keepaliveTime) {
          this.keepaliveTime = _0x55888b;
        }
      }
      ["getCallCredentials"]() {
        return this.secureConnector.getCallCredentials();
      }
      ["getChannel"]() {
        if (!this.subchannelChannel) {
          this.subchannelChannel = new _0x399f32.SingleSubchannelChannel(this, this.channelTarget, this.options);
        }
        return this.subchannelChannel;
      }
      ["addDataWatcher"](_0x14750c) {
        throw Error("Not implemented");
      }
      ["getOrCreateDataProducer"](_0x30d4b7, _0x27da43) {
        let _0x5003c3 = this.dataProducers.get(_0x30d4b7);
        if (_0x5003c3) {
          return _0x5003c3;
        }
        let _0x47a485 = _0x27da43(this);
        this.dataProducers.set(_0x30d4b7, _0x47a485);
        return _0x47a485;
      }
      ["removeDataProducer"](_0x3f2a56) {
        this.dataProducers["delete"](_0x3f2a56);
      }
    }
    _0x1966a0.Subchannel = _0x5921f0;
  });
  var Cp = y(_0x312b05 => {
    var _0x3f93ec;
    Object.defineProperty(_0x312b05, '__esModule', {
      'value': true
    });
    _0x312b05.GRPC_NODE_USE_ALTERNATIVE_RESOLVER = undefined;
    _0x312b05.GRPC_NODE_USE_ALTERNATIVE_RESOLVER = ((_0x3f93ec = process.env.GRPC_NODE_USE_ALTERNATIVE_RESOLVER) !== null && _0x3f93ec !== undefined ? _0x3f93ec : 'false') === "true";
  });
  