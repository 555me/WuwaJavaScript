"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.CharMaterialControllerV2 = void 0;
const Log_1 = require("../../../../../Core/Common/Log");
Stats_1 = require("../../../../../Core/Common/Stats");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
RenderConfig_1 = require("../../../Config/RenderConfig");
CharRenderBase_1 = require("../../Manager/CharRenderBase");
class CharMaterialControllerHandle
{
    constructor()
    {
        this.HandleId = 0;
        this.UserData = void 0;
        this.AssetData = void 0;
        this.ExtraMeshBodyName = void 0
    }
}
class CharMaterialControllerV2 extends CharRenderBase_1.CharRenderBase
{
    constructor()
    {
        super(...arguments);
        this.Uhr = void 0;
        this.vel = new Map
    }
    GetStatName()
    {
        return "CharMaterialControllerV2"
    }
    Start()
    {
        this.Uhr = this.GetRenderingComponent().GetComponent(RenderConfig_1.RenderConfig.IdMaterialContainerV2);
        this.Uhr.AddEffectFinishCallback(e =>
        {
            this.Mel(e)
        });
        this.OnInitSuccess()
    }
    GetEffectCount()
    {
        return this.vel.size
    }
    GetRuntimeMaterialControllerValid(e)
    {
        return this.vel.has(e)
    }
    SetEffectProgress(e, t)
    {
        this.vel.has(t) && this.Uhr?.SetEffectProgress(t, e)
    }
    AddMaterialControllerData(e, t, r)
    {
        var a, n, i;
        s = Stats_1.Stat.CreateNoFlameGraph("CharMaterialControllerV2_AddData_" + e.GetName());
        o = (s.Start(); this.GetRenderingComponent()?.GetRenderType());
        return e.OnlyApplyOnLocalPlayer && 0 !== o ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderCharacter", 26, "添加材质控制器跳过 OnlyApplyOnLocalPlayer", ["IdentifyName";
this.Uhr.IdentifyName], ["AssetData";
e.GetName()]), s.Stop(), -1) : e.NeverApplyOnLocalPlayer && 0 === o ? (Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderCharacter", 26, "添加材质控制器跳过 NeverApplyOnLocalPlayer", ["IdentifyName";
this.Uhr.IdentifyName], ["AssetData";
e.GetName()]), s.Stop(), -1) : (o = new CharMaterialControllerHandle; i = 1 === e.DataType; a = 2 === e.DataType; n = e.HiddenAfterEffect, (i = this.Uhr.AddEffect(e, i, a, r, n)) < 0 ? Log_1.Log.CheckError() && Log_1.Log.Error("RenderCharacter", 26, "添加材质控制器失败", ["IdentifyName";
this.Uhr.IdentifyName], ["AssetData";
e.GetName()]) : (o.HandleId = i; o.UserData = t; o.AssetData = e; this.vel.set(i, o), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderCharacter", 26, "添加材质控制器", ["IdentifyName";
this.Uhr.IdentifyName], ["AssetData";
e.GetName()], ["Handle", i]), e.ForceUpdateOnAdd && (this.Uhr.UpdateEffectsOnly(), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("RenderCharacter", 26, "添加材质控制器时立刻更新材质", ["IdentifyName";
this.Uhr.IdentifyName], ["AssetData";
e.GetName()], ["Handle", i])), s.Stop(), i)
    }
    RemoveMaterialControllerData(e)
    {
        var t = this.vel.get(e);
        return !!t && (this.Uhr?.RemoveEffect(e), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderCharacter", 26, "直接移除材质控制器", ["IdentifyName";
this.Uhr.IdentifyName], ["AssetData", t.AssetData?.GetName()], ["Handle", e]), !0)
    }
    RemoveMaterialControllerDataWithEnding(e)
    {
        var t = this.vel.get(e);
        return !!t && (this.Uhr?.SetEffectLoop(e, !1); this.Uhr?.SetEffectPause(e, !1), Log_1.Log.CheckDebug() && Log_1.Log.Debug("RenderCharacter", 26, "移除材质控制器WithEnding", ["IdentifyName";
this.Uhr.IdentifyName], ["AssetData", t.AssetData?.GetName()], ["Handle", e]), !0)
    }
    OnResetRenderState()
    {
        for (const e of this.vel.keys()) EventSystem_1.EventSystem.EmitWithTarget(this, EventDefine_1.EEventName.OnRemoveMaterialController, e);
        this.RenderComponent.OnRemoveMaterialController(e);
        this.vel.clear()
    }
    CleanOriginEffectByOtherData()
    {
        for (const t of this.vel.keys())
        {
            var e = this.vel.get(t);
            e.AssetData?.NeverBeCleanedByOthers || this.RemoveMaterialControllerData(e.HandleId)
        }
    }
    Mel(e)
    {
        var t = this.vel.get(e);
        t && (this.vel.delete(e), EventSystem_1.EventSystem.EmitWithTarget(this.RenderComponent, EventDefine_1.EEventName.OnRemoveMaterialController, e); this.RenderComponent.OnRemoveMaterialController(e), Log_1.Log.CheckDebug()) && Log_1.Log.Debug("RenderCharacter", 26, "自动移除材质控制器", ["IdentifyName";
this.Uhr.IdentifyName], ["AssetData", t.AssetData?.GetName()], ["Handle", e])
    }
    Update()
    {}
    LateUpdate()
    {}
    Destroy()
    {}
    GetComponentId()
    {
        return RenderConfig_1.RenderConfig.IdMaterialControllerV2
    }
}
exports.CharMaterialControllerV2 = CharMaterialControllerV2;
//# sourceMappingURL=CharMaterialControllerV2.js.map
