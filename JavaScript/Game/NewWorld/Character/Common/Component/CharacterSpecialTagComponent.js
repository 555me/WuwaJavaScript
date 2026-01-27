"use strict";
var __decorate = this && this.__decorate || function(t, e, i, s) {
    var o, r = arguments.length,
        a = r < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, i, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(o = t[h]) && (a = (r < 3 ? o(a) : 3 < r ? o(e, i, a) : o(e, i)) || a);
    return 3 < r && a && Object.defineProperty(e, i, a), a
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.CharacterSpecialTagComponent = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    EntityComponent_1 = require("../../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem");
class SpecialTagListener {
    constructor() {
        this.Lie = void 0, this.dQf = 0, this.lNe = !0, this.mQf = !1, this.fQf = [], this.gQf = [], this.CQf = new Set, this.yzt = void 0, this.pQf = (t, e) => {
            this.mQf = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[SpecialTagListener] TagListenerStateChange", ["tagId", t], ["tagExist", e]), this._Fe(0), this.vQf()
        }, this.yQf = (t, e) => {
            e ? this.CQf.has(t) || (this.CQf.add(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[SpecialTagListener] ForbidTagSet", ["add", t], ["size", this.CQf.size])) : this.CQf.has(t) && (this.CQf.delete(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 42, "[SpecialTagListener] ForbidTagSet", ["delete", t], ["size", this.CQf.size]), this._Fe(0), this.vQf()
        }
    }
    InitTagListener(t, e, i, s, o) {
        if (this.Lie = t, this.dQf = e, this.gQf = s, this.fQf = i, this.yzt = o, this.Lie) {
            this.Lie.AddTagAddOrRemoveListener(this.dQf, this.pQf);
            for (const r of this.fQf) this.Lie.AddTagAddOrRemoveListener(r, this.yQf)
        }
    }
    ClearTagListener() {
        if (this.Lie) {
            this.Lie.RemoveTagAddOrRemoveListener(this.dQf, this.pQf);
            for (const t of this.fQf) this.Lie.RemoveTagAddOrRemoveListener(t, this.yQf)
        }
    }
    vQf() {
        if (this.Lie) {
            var t = 0 < this.CQf.size || !this.mQf || !this.lNe;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[SpecialTagListener] UpdateTargetTagList", ["forbid", this.CQf.size], ["HasListenerTag", this.mQf], ["Condition", this.lNe]);
            for (const e of this.gQf) t || this.Lie.HasTag(e) || (this.Lie.AddTag(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[SpecialTagListener] AddTag", ["tag", e])), t && this.Lie.HasTag(e) && (this.Lie.RemoveTag(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 42, "[SpecialTagListener] RemoveTag", ["tag", e])
        }
    }
    _Fe(t) {
        return !!this.yzt && (t = this.yzt(t), this.lNe !== t) && (this.lNe = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[SpecialTagListener] SetCondition", ["value", t]), !0)
    }
    UpdateCondition(t) {
        this._Fe(t) && this.vQf()
    }
}
class SpecialTagConfig {
    constructor() {
        this.cig = void 0
    }
    Init(t, e, i) {
        if (e && t) {
            var s = e.SpecialTagListener.SpecialTagListener.TagId,
                o = [];
            for (let t = 0; t < e.SpecialTagListener.ForbidTagList.GameplayTags.Num(); t++) o.push(e.SpecialTagListener.ForbidTagList.GameplayTags.Get(t).TagId);
            var r = [];
            for (let t = 0; t < e.SpecialTagListener.TargetTagList.GameplayTags.Num(); t++) r.push(e.SpecialTagListener.TargetTagList.GameplayTags.Get(t).TagId);
            this.cig = new SpecialTagListener, this.cig.InitTagListener(t, s, o, r, i)
        }
    }
    Clear() {
        this.cig?.ClearTagListener()
    }
    UpdateCondition(t) {
        this.cig?.UpdateCondition(t)
    }
}
let CharacterSpecialTagComponent = class CharacterSpecialTagComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.SQf = 0, this.MQf = new Map, this.Lie = void 0
    }
    OnStart() {
        return this.Lie = this.Entity.GetComponent(215), !0
    }
    OnTick(t) {
        if (this.MQf.size)
            for (const e of this.MQf.values()) e.UpdateCondition(t)
    }
    OnEnd() {
        for (const t of this.MQf) t[1].Clear();
        return !0
    }
    InitTagListenerConfig(t, i) {
        const s = this.SQf++;
        return ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_SpecialTagConfig_C", () => {
            ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.BP_SpecialTagConfig_C, t => {
                var e;
                t && this.Lie && ((e = new SpecialTagConfig).Init(this.Lie, t, i), this.MQf.set(s, e))
            })
        }), s
    }
    RemoveTagListenerConfig(t) {
        this.MQf.has(t) && (this.MQf.get(t).Clear(), this.MQf.delete(t))
    }
};
CharacterSpecialTagComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(216)], CharacterSpecialTagComponent), exports.CharacterSpecialTagComponent = CharacterSpecialTagComponent;
//# sourceMappingURL=CharacterSpecialTagComponent.js.map