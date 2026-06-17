"use strict";
var BaseTagComponent_1, __decorate = this && this.__decorate || function (t, e, a, n) {
    var o, s = arguments.length,
        r = s < 3 ? e : null === n ? n = Object.getOwnPropertyDescriptor(e, a) : n;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(t, e, a, n);
    else
        for (var i = t.length - 1; 0 <= i; i--)(o = t[i]) && (r = (s < 3 ? o(r) : 3 < s ? o(e, a, r) : o(e, a)) ||
            r);
    return 3 < s && r && Object.defineProperty(e, a, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.BaseTagComponent = void 0;
const Log_1 = require("../../../../Core/Common/Log"),
    Stats_1 = require("../../../../Core/Common/Stats"),
    EntityComponent_1 = require("../../../../Core/Entity/EntityComponent"),
    RegisterComponent_1 = require("../../../../Core/Entity/RegisterComponent"),
    Macro_1 = require("../../../../Core/Preprocessor/Macro"),
    GameplayTagUtils_1 = require("../../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    CharacterTagContainer_1 = require("../../Character/Common/Component/Abilities/CharacterTagContainer");
class TagSwitchedTask {
    constructor() {
        this.Qor = 0, this.B7 = void 0, this.Xte = void 0
    }
    StartTask(t, e, a, n) {
        this.Qor = t, this.B7 = e, this.Xte = a, this.Xte?.AddTagAddOrRemoveListener(this.Qor, e, n)
    }
    EndTask() {
        this.Xte?.RemoveTagAddOrRemoveListener(this.Qor, this.B7)
    }
}
class TagChangedTask {
    constructor() {
        this.Qor = 0, this.B7 = void 0, this.Xte = void 0
    }
    StartTask(t, e, a, n) {
        this.Qor = t, this.B7 = e, this.Xte = a, this.Xte?.AddTagChangedListener(this.Qor, this.B7, n)
    }
    EndTask() {
        this.Xte?.RemoveTagChangedListener(this.Qor, this.B7)
    }
}
let BaseTagComponent = BaseTagComponent_1 = class BaseTagComponent extends EntityComponent_1.EntityComponent {
    constructor() {
        super(...arguments), this.TagSwitchedCallbacks = new Map, this.TagChangedCallbacks = new Map, this
            .TagContainer = new CharacterTagContainer_1.TagContainer, this.Ac_ = new Map
    }
    OnInit() {
        return this.TagContainer.AddAnyTagListener((t, e, a, n) => {
            this.OnAnyTagChanged(t, e, a, n)
        }), !0
    }
    OnStart() {
        var t = this.Entity.GetComponent(0);
        let e = void 0;
        return (e = (t?.IsVehicle() ? this.Entity.GetComponent(251) : this.Entity.GetComponent(3))
                ?.Actor?.AbilitySystemComponent)
            ?.IsValid() && this.TagContainer.BindTsTagContainer(e), !0
    }
    OnEnd() {
        return this.TagContainer.Clear(), !0
    }
    Emit(t, e, ...a) {
        if (void 0 !== t && void 0 !== e) {
            var n = GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(t);
            for (const o of [...e]) try {
                o(...a)
            } catch (t) {
                t instanceof Error ? Log_1.Log.CheckError() && Log_1.Log.ErrorWithStack("Event", 19,
                        "tag事件回调执行异常", t, ["tag", n], ["error", t.message]) : Log_1.Log.CheckError() &&
                    Log_1.Log.Error("Event", 19, "tag事件回调执行异常", ["tag", n], ["error", t])
            }
        }
    }
    AddTag(t) {
        void 0 !== t && this.TagContainer.AddExactTag(1, t)
    }
    RemoveTag(t) {
        return void 0 !== t && (this.TagContainer.RemoveTag(1, t), this.TagContainer.RemoveTag(4, t), !0)
    }
    HasTag(t) {
        return this.TagContainer.ContainsTag(t)
    }
    HasExactTag(t) {
        return this.TagContainer.ContainsExactTag(t)
    }
    HasAnyTag(t) {
        for (const e of t)
            if (this.HasTag(e)) return !0;
        return !1
    }
    HasAnyTagContainer(t) {
        var e = t.GameplayTags;
        for (let t = e.Num() - 1; 0 <= t; --t)
            if (this.HasTag(e.Get(t)
                    .TagId)) return !0;
        return !1
    }
    HasAllTag(t) {
        for (const e of t)
            if (!this.HasTag(e)) return !1;
        return !0
    }
    GetTagCount(t) {
        return void 0 === t ? 0 : this.TagContainer.GetTagCount(t)
    }
    ListenForTagAddOrRemove(t, e, a) {
        var n;
        if (void 0 !== t && e) return (n = new TagSwitchedTask)
            .StartTask(t, e, this, a), n;
        Log_1.Log.CheckError() && Log_1.Log.Error("Character", 19, "回调函数添加失败", ["tag", GameplayTagUtils_1
            .GameplayTagUtils.GetNameByTagId(t)
        ])
    }
    HasTagAddOrRemoveListener(t, e) {
        t = this.TagSwitchedCallbacks.get(t);
        return !!t && t?.has(e)
    }
    AddTagAddOrRemoveListener(e, a, t) {
        if (void 0 !== e && a) {
            let t = this.TagSwitchedCallbacks.get(e);
            t || this.TagSwitchedCallbacks.set(e, t = new Set), t.has(a) ? Log_1.Log.CheckWarn() && Log_1.Log
                .Warn("Character", 19, "重复添加回调函数", ["tag", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(
                    e)], ["callbackName", a.name]) : t.add(a)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 19, "回调函数添加失败", ["tag", GameplayTagUtils_1
            .GameplayTagUtils.GetNameByTagId(e)
        ], ["callbackName", a?.name])
    }
    RemoveTagAddOrRemoveListener(t, e) {
        t = this.TagSwitchedCallbacks.get(t);
        t && t.delete(e)
    }
    ListenForTagAnyCountChanged(t, e) {
        var a;
        if (void 0 !== t && e) return (a = new TagChangedTask)
            .StartTask(t, e, this), a;
        Log_1.Log.CheckError() && Log_1.Log.Error("Character", 19, "回调函数添加失败", ["tag", GameplayTagUtils_1
            .GameplayTagUtils.GetNameByTagId(t)
        ])
    }
    AddTagChangedListener(e, a, t) {
        if (void 0 !== e && a) {
            let t = this.TagChangedCallbacks.get(e);
            t || this.TagChangedCallbacks.set(e, t = new Set), t.has(a) ? Log_1.Log.CheckWarn() && Log_1.Log
                .Warn("Character", 19, "重复添加回调函数", ["tag", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(
                    e)], ["callbackName", a.name]) : t.add(a)
        } else Log_1.Log.CheckError() && Log_1.Log.Error("Character", 19, "回调函数添加失败", ["tag", GameplayTagUtils_1
            .GameplayTagUtils.GetNameByTagId(e)
        ])
    }
    RemoveTagChangedListener(t, e) {
        t = this.TagChangedCallbacks.get(t);
        t && t.delete(e)
    }
    GetTagDebugStrings() {
        return this.TagContainer?.GetDebugString() ?? ""
    }
    OnAnyTagChanged(t, e, a, n) {
        var o;
        BaseTagComponent_1.Pc_.Start(), void 0 !== t && a !== e && (BaseTagComponent_1.wc_.Start(), 0 < a != (
                o = 0 < e) && this.Emit(t, this.TagSwitchedCallbacks.get(t), t, o), this.Emit(t, this
                .TagChangedCallbacks.get(t), e, t, n, a), BaseTagComponent_1.wc_.Stop(), BaseTagComponent_1
            .Dc_.Start(), (o = GameplayTagUtils_1.GameplayTagUtils.GetGameplayTagById(t)) && EventSystem_1
            .EventSystem.EmitWithTarget(o, EventDefine_1.EEventName.OnGlobalGameplayTagChanged, this.Entity
                .Id, t, a, e), BaseTagComponent_1.Dc_.Stop(), this.Entity.GetComponent(226)
            ?.OnTagChanged(t)), BaseTagComponent_1.Pc_.Stop()
    }
    GetChildrenTags(t) {
        var e = [];
        for (const a of this.TagContainer.GetAllExactTags()) a !== t && GameplayTagUtils_1.GameplayTagUtils
            .IsChildTag(a, t) && e.push(a);
        return e
    }
};
BaseTagComponent.Rc_ = new Map, BaseTagComponent.Pc_ = Stats_1.Stat.Create("BaseTagComponent.OnAnyTagChanged"),
    BaseTagComponent.wc_ = Stats_1.Stat.Create("BaseTagComponent.OnAnyTagChanged.Callbacks"), BaseTagComponent.Dc_ =
    Stats_1.Stat.Create("BaseTagComponent.OnAnyTagChanged.OnGlobalGameplayTagChanged"), BaseTagComponent =
    BaseTagComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(221)], BaseTagComponent), exports
    .BaseTagComponent = BaseTagComponent;
//# sourceMappingURL=BaseTagComponent.js.map
