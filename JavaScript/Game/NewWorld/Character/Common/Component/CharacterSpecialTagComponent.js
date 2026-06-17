"use strict";
var __decorate = this && this.__decorate || function (t, e, i, s) {
    var o, r = arguments.length,
        a = r < 3 ? e : null === s ? s = Object.getOwnPropertyDescriptor(e, i) : s;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) a = Reflect.decorate(t, e, i, s);
    else
        for (var h = t.length - 1; 0 <= h; h--)(o = t[h]) && (a = (r < 3 ? o(a) : 3 < r ? o(e, i, a) : o(e, i)) ||
            a);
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
        this.Lie = void 0, this.Usg = 0, this.lNe = !0, this.xsg = !1, this.Bsg = [], this.ksg = [], this.qsg =
            new Set, this.yzt = void 0, this.Osg = (t, e) => {
                this.xsg = e, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                        "[SpecialTagListener] TagListenerStateChange", ["tagId", t], ["tagExist", e]), this._Fe(0),
                    this.Gsg()
            }, this.Fsg = (t, e) => {
                e ? this.qsg.has(t) || (this.qsg.add(t), Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42,
                        "[SpecialTagListener] ForbidTagSet", ["add", t], ["size", this.qsg.size])) : this.qsg.has(
                    t) && (this.qsg.delete(t), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 42,
                        "[SpecialTagListener] ForbidTagSet", ["delete", t], ["size", this.qsg.size]), this._Fe(0),
                    this.Gsg()
            }
    }
    InitTagListener(t, e, i, s, o) {
        if (this.Lie = t, this.Usg = e, this.ksg = s, this.Bsg = i, this.yzt = o, this.Lie) {
            this.Lie.AddTagAddOrRemoveListener(this.Usg, this.Osg);
            for (const r of this.Bsg) this.Lie.AddTagAddOrRemoveListener(r, this.Fsg)
        }
    }
    ClearTagListener() {
        if (this.Lie) {
            this.Lie.RemoveTagAddOrRemoveListener(this.Usg, this.Osg);
            for (const t of this.Bsg) this.Lie.RemoveTagAddOrRemoveListener(t, this.Fsg)
        }
    }
    Gsg() {
        if (this.Lie) {
            var t = 0 < this.qsg.size || !this.xsg || !this.lNe;
            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Character", 42, "[SpecialTagListener] UpdateTargetTagList", [
                "forbid", this.qsg.size
            ], ["HasListenerTag", this.xsg], ["Condition", this.lNe]);
            for (const e of this.ksg) t || this.Lie.HasTag(e) || (this.Lie.AddTag(e), Log_1.Log.CheckDebug() &&
                    Log_1.Log.Debug("Character", 42, "[SpecialTagListener] AddTag", ["tag", e])), t && this.Lie
                .HasTag(e) && (this.Lie.RemoveTag(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("Character", 42,
                    "[SpecialTagListener] RemoveTag", ["tag", e])
        }
    }
    _Fe(t) {
        return !!this.yzt && (t = this.yzt(t), this.lNe !== t) && (this.lNe = t, Log_1.Log.CheckDebug() && Log_1.Log
            .Debug("Character", 42, "[SpecialTagListener] SetCondition", ["value", t]), !0)
    }
    UpdateCondition(t) {
        this._Fe(t) && this.Gsg()
    }
}
class SpecialTagConfig {
    constructor() {
        this.a2g = void 0
    }
    Init(t, e, i) {
        if (e && t) {
            var s = e.SpecialTagListener.SpecialTagListener.TagId,
                o = [];
            for (let t = 0; t < e.SpecialTagListener.ForbidTagList.GameplayTags.Num(); t++) o.push(e
                .SpecialTagListener.ForbidTagList.GameplayTags.Get(t)
                .TagId);
            var r = [];
            for (let t = 0; t < e.SpecialTagListener.TargetTagList.GameplayTags.Num(); t++) r.push(e
                .SpecialTagListener.TargetTagList.GameplayTags.Get(t)
                .TagId);
            this.a2g = new SpecialTagListener, this.a2g.InitTagListener(t, s, o, r, i)
        }
    }
    Clear() {
        this.a2g?.ClearTagListener()
    }
    UpdateCondition(t) {
        this.a2g?.UpdateCondition(t)
    }
}
let CharacterSpecialTagComponent = class CharacterSpecialTagComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.Nsg = 0, this.Vsg = new Map, this.Lie = void 0
    }
    OnStart() {
        return this.Lie = this.Entity.GetComponent(221), !0
    }
    OnTick(t) {
        if (this.Vsg.size)
            for (const e of this.Vsg.values()) e.UpdateCondition(t)
    }
    OnEnd() {
        for (const t of this.Vsg) t[1].Clear();
        return !0
    }
    InitTagListenerConfig(t, i) {
        const s = this.Nsg++;
        return ResourceSystem_1.ResourceSystem.LoadTypeAsync("BP_SpecialTagConfig_C", () => {
            ResourceSystem_1.ResourceSystem.LoadAsync(t, UE.BP_SpecialTagConfig_C, t => {
                var e;
                t && this.Lie && ((e = new SpecialTagConfig)
                    .Init(this.Lie, t, i), this.Vsg.set(s, e))
            })
        }), s
    }
    RemoveTagListenerConfig(t) {
        this.Vsg.has(t) && (this.Vsg.get(t)
            .Clear(), this.Vsg.delete(t))
    }
};
CharacterSpecialTagComponent = __decorate([(0, RegisterComponent_1.RegisterComponent)(222)],
    CharacterSpecialTagComponent), exports.CharacterSpecialTagComponent = CharacterSpecialTagComponent;
//# sourceMappingURL=CharacterSpecialTagComponent.js.map
