"use strict";
var __decorate = this && this.__decorate || function(e, r, t, o) {
    var l, n = arguments.length,
        i = n < 3 ? r : null === o ? o = Object.getOwnPropertyDescriptor(r, t) : o;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, r, t, o);
    else
        for (var s = e.length - 1; 0 <= s; s--)(l = e[s]) && (i = (n < 3 ? l(i) : 3 < n ? l(r, t, i) : l(r, t)) || i);
    return 3 < n && i && Object.defineProperty(r, t, i), i
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WorldLevelModel = void 0;
const Descriptors_1 = require("../../../Core/CrossDataSource/Descriptors"),
    ModelBase_1 = require("../../../Core/Framework/ModelBase"),
    EventCSharpBridge_1 = require("../../Common/Event/EventCSharpBridge"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager");
let WorldLevelModel = class WorldLevelModel extends ModelBase_1.ModelBase {
    constructor() {
        super(...arguments), this.OriginWorldLevelInner = 0, this.CurWorldLevelInner = 0, this.LastChangeWorldLevelTimeStamp = 0, this.SexInner = 0, this.WorldLevelChangeTarget = 0
    }
    get WorldLevelMultilingualText() {
        return ConfigManager_1.ConfigManager.TextConfig.GetTextById("WorldLevel") ?? ""
    }
    get CurWorldLevel() {
        return this.CurWorldLevelInner
    }
    set CurWorldLevel(e) {
        this.CurWorldLevelInner !== e && (this.CurWorldLevelInner = e, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.CurWorldLevelChange), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsSyncWorldLevelChangeEvent))
    }
    get OriginWorldLevel() {
        return this.OriginWorldLevelInner
    }
    set OriginWorldLevel(e) {
        var r = e > this.OriginWorldLevelInner;
        this.OriginWorldLevelInner = e, r && (EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OriginWorldLevelUp), EventCSharpBridge_1.EventCSharpBridge.Emit(EventDefine_1.EEventName.TsSyncOriginWorldLevelUpEvent))
    }
    get Sex() {
        return this.SexInner
    }
    set Sex(e) {
        this.SexInner = e
    }
    OnInit() {
        return !(this.LastChangeWorldLevelTimeStamp = 0)
    }
    OnClear() {
        return !0
    }
};
__decorate([(0, Descriptors_1.CSharpField)("OriginWorldLevelInner")], WorldLevelModel.prototype, "OriginWorldLevelInner", void 0), __decorate([(0, Descriptors_1.CSharpField)("CurWorldLevelInner")], WorldLevelModel.prototype, "CurWorldLevelInner", void 0), __decorate([(0, Descriptors_1.CSharpField)("LastChangeWorldLevelTimeStamp")], WorldLevelModel.prototype, "LastChangeWorldLevelTimeStamp", void 0), __decorate([(0, Descriptors_1.CSharpField)("SexInner")], WorldLevelModel.prototype, "SexInner", void 0), __decorate([(0, Descriptors_1.CSharpField)("WorldLevelChangeTarget")], WorldLevelModel.prototype, "WorldLevelChangeTarget", void 0), WorldLevelModel = __decorate([(0, Descriptors_1.CSharpDataSingletonProxy)("", "WorldLevelModel")], WorldLevelModel), exports.WorldLevelModel = WorldLevelModel;
//# sourceMappingURL=WorldLevelModel.js.map