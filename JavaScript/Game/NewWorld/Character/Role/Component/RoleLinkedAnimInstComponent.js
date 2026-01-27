"use strict";
var RoleLinkedAnimInstComponent_1, __decorate = this && this.__decorate || function(e, t, n, i) {
    var o, s = arguments.length,
        r = s < 3 ? t : null === i ? i = Object.getOwnPropertyDescriptor(t, n) : i;
    if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) r = Reflect.decorate(e, t, n, i);
    else
        for (var a = e.length - 1; 0 <= a; a--)(o = e[a]) && (r = (s < 3 ? o(r) : 3 < s ? o(t, n, r) : o(t, n)) || r);
    return 3 < s && r && Object.defineProperty(t, n, r), r
};
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoleLinkedAnimInstComponent = void 0;
const ue_1 = require("ue"),
    Log_1 = require("../../../../../Core/Common/Log"),
    RegisterComponent_1 = require("../../../../../Core/Entity/RegisterComponent"),
    ResourceSystem_1 = require("../../../../../Core/Resource/ResourceSystem"),
    DataTableUtil_1 = require("../../../../../Core/Utils/DataTableUtil"),
    GameplayTagUtils_1 = require("../../../../../Core/Utils/GameplayTagUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    CharacterNameDefines_1 = require("../../Common/CharacterNameDefines"),
    CharacterLinkedAnimInstComponent_1 = require("../../Common/Component/CharacterLinkedAnimInstComponent");
let RoleLinkedAnimInstComponent = RoleLinkedAnimInstComponent_1 = class RoleLinkedAnimInstComponent extends CharacterLinkedAnimInstComponent_1.CharacterLinkedAnimInstComponent {
    constructor() {
        super(...arguments), this.TagComp = void 0, this.MorphComp = void 0, this.Hwm = 0, this.$wm = 0, this.jJf = void 0, this.OnPrevTagChanged = (e, t) => {
            if (t) {
                const n = RoleLinkedAnimInstComponent_1.PreloadMap.get(e);
                if (0 === this.CurrentActivate && this.Hwm !== n) {
                    const i = this.GetGameplayABPAssetPath(n);
                    Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 6, "LinkedAnim: OnPrevTagChanged", ["tag", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e)], ["Path", i]), this.$wm = n, ResourceSystem_1.ResourceSystem.LoadAsync(i, ue_1.Class, e => {
                        var t;
                        e ? 0 === this.CurrentActivate && this.$wm === n && (Log_1.Log.CheckDebug() && Log_1.Log.Debug("Role", 6, "LinkedAnim", ["Class", e?.GetName()]), this.jJf = e, this.Hwm = n, t = this.AnimComp?.Actor?.Mesh) && (t.LinkAnimGraphByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY, e), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnRoleGameplayAnimInstChanged, t.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY))) : Log_1.Log.CheckError() && Log_1.Log.Error("Role", 57, "Invalid LinkedAnim", ["path", i])
                    })
                } else 0 !== this.CurrentActivate && this.CurrentActivate !== n && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Role", 6, "LinkedAnim: OnPrevTagChanged 与当前激活不同", ["CurrentActivate", this.CurrentActivate], ["name", n])
            }
        }, this.OnActivateTagChanged = (e, t) => {
            var n;
            t ? (t = RoleLinkedAnimInstComponent_1.ActivateMap.get(e), this.CurrentActivate !== t && (this.Hwm === t ? this.CurrentActivate = t : (0 !== this.Hwm && Log_1.Log.CheckWarn() && Log_1.Log.Warn("Role", 6, "LinkedAnim: OnActivateTagChanged 没有预加载就使用", ["CurrentPreload", this.Hwm], ["name", t]), this.CurrentActivate = t, this.Hwm = t, t = this.GetGameplayABPAssetPath(this.CurrentActivate), n = ResourceSystem_1.ResourceSystem.Load(t, ue_1.Class), this.jJf = n, Log_1.Log.CheckWarn() && Log_1.Log.Warn("Role", 6, "LinkedAnim: OnActivateTagChanged 没有预加载", ["tag", GameplayTagUtils_1.GameplayTagUtils.GetNameByTagId(e)], ["Path", t]), (e = this.AnimComp?.Actor?.Mesh) && (e.LinkAnimGraphByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY, n), EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnRoleGameplayAnimInstChanged, e.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY)))))) : this.CurrentActivate = 0
        }, this._7_ = (e, t, n) => {
            var i = this.AnimComp?.Actor?.Mesh;
            !i || i.bCacheFirstAnimInstance && i.bUseAnimInstanceCachePool || this.jJf && this.MorphComp?.Valid && 0 === this.MorphComp.GetMorphType() && i.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY)?.GetClass() !== this.jJf && i.LinkAnimGraphByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY, this.jJf)
        }
    }
    static get Dependencies() {
        return [3, 215, 186]
    }
    OnStart() {
        if (super.OnStart(), this.TagComp = this.Entity.GetComponent(215), this.MorphComp = this.Entity.GetComponent(306), !RoleLinkedAnimInstComponent_1.TQm) {
            RoleLinkedAnimInstComponent_1.TQm = !0, RoleLinkedAnimInstComponent_1.PreloadMap = new Map, RoleLinkedAnimInstComponent_1.ActivateMap = new Map;
            var e = DataTableUtil_1.DataTableUtil.GetDataTableAllRow(28);
            if (e)
                for (const i of e) GameplayTagUtils_1.GameplayTagUtils.IsValidTag(i.PreloadTag) && RoleLinkedAnimInstComponent_1.PreloadMap.set(i.PreloadTag.TagId, i.Type), GameplayTagUtils_1.GameplayTagUtils.IsValidTag(i.ActiveTag) && RoleLinkedAnimInstComponent_1.ActivateMap.set(i.ActiveTag.TagId, i.Type)
        }
        if (this.TagComp) {
            for (var [t] of RoleLinkedAnimInstComponent_1.PreloadMap) this.TagComp.AddTagAddOrRemoveListener(t, this.OnPrevTagChanged);
            for (var [n] of RoleLinkedAnimInstComponent_1.ActivateMap) this.TagComp.AddTagAddOrRemoveListener(n, this.OnActivateTagChanged)
        }
        return EventSystem_1.EventSystem.AddWithTarget(this.Entity, EventDefine_1.EEventName.OnCharacterMorphTypeChanged, this._7_), !0
    }
    OnEnd() {
        if (EventSystem_1.EventSystem.RemoveWithTarget(this.Entity, EventDefine_1.EEventName.OnCharacterMorphTypeChanged, this._7_), this.TagComp) {
            for (var [e] of RoleLinkedAnimInstComponent_1.PreloadMap) this.TagComp.RemoveTagAddOrRemoveListener(e, this.OnPrevTagChanged);
            for (var [t] of RoleLinkedAnimInstComponent_1.ActivateMap) this.TagComp.RemoveTagAddOrRemoveListener(t, this.OnActivateTagChanged)
        }
        return super.OnEnd()
    }
    SyncLinkGameplayAnimBlueprint(e) {
        return !!super.SyncLinkGameplayAnimBlueprint(e) && (e = this.AnimComp.Actor.Mesh, EventSystem_1.EventSystem.EmitWithTarget(this.Entity, EventDefine_1.EEventName.OnRoleGameplayAnimInstChanged, e.GetLinkedAnimGraphInstanceByTag(CharacterNameDefines_1.CharacterNameDefines.ABP_GAMEPLAY)), !0)
    }
};
RoleLinkedAnimInstComponent.TQm = !1, RoleLinkedAnimInstComponent.PreloadMap = void 0, RoleLinkedAnimInstComponent.ActivateMap = void 0, RoleLinkedAnimInstComponent = RoleLinkedAnimInstComponent_1 = __decorate([(0, RegisterComponent_1.RegisterComponent)(107)], RoleLinkedAnimInstComponent), exports.RoleLinkedAnimInstComponent = RoleLinkedAnimInstComponent;
//# sourceMappingURL=RoleLinkedAnimInstComponent.js.map