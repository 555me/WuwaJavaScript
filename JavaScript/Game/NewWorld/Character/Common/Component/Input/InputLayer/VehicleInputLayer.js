"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.VehicleInputLayer = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
InputEnums_1 = require("../../../../../../Input/InputEnums");
InputLayer_1 = require("../../../../../../Input/InputLayer");
NPC_VEHICLE_INPUT_CLASS_PATH = "/Game/Aki/Character/NPC/BP_InputComponent_NpcVehicle.BP_InputComponent_NpcVehicle_C";
class VehicleInputLayer extends InputLayer_1.InputLayer
{
    constructor()
    {
        super(...arguments);
        this.Aia = void 0;
        this.xBu = void 0
    }
    NdS(t)
    {
        var s = t.GetComponent(259);
        return s?.VehicleOwner?.InputComponentClass ?
        {
            InputClassPath: s.VehicleOwner.InputComponentClass.AssetPathName?.toString(),
            Owner: s.VehicleOwner
        } : (s = t.GetComponent(3))?.Actor ?
        {
            InputClassPath: NPC_VEHICLE_INPUT_CLASS_PATH,
            Owner: s.Actor
        } : void(Log_1.Log.CheckError() && Log_1.Log.Error("Input", 73, "[VehicleInputLayer] 实体没有可用类型的ActorComponent", ["EntityId", t.Id]))
    }
    Init(t)
    {
        const s = t.Entity;
        e = this.NdS(s);
        e && (this.ResetBpInputComp(); this.Aia || ResourceSystem_1.ResourceSystem.LoadAsync(e.InputClassPath, UE.Class; t =>
        {
            e.Owner?.IsValid() ? (this.Aia = e.Owner.AddComponentByClass(t, !1, MathUtils_1.MathUtils.DefaultTransform, !1); this.Aia?.IsValid() ? (this.Aia.OwnerActor = e.Owner; this.xBu = this.Aia) : (Log_1.Log.CheckError() && Log_1.Log.Error("Input", 73, "[VehicleInputLayer] 添加InputComponent失败", ["EntityId", s.Id], ["InputClassPath", e.InputClassPath]); this.Aia = void 0)) : Log_1.Log.CheckError() && Log_1.Log.Error("Input", 73, "[VehicleInputLayer] 异步加载完资源后Owner无效", ["EntityId", s.Id])
        }) === ResourceSystem_1.ResourceSystem.InvalidId && Log_1.Log.CheckError() && Log_1.Log.Error("Input", 73, "[VehicleInputLayer] 异步加载资源失败", ["EntityId", s.Id], ["InputClassPath", e.InputClassPath]))
    }
    Clear()
    {
        this.Aia = void 0;
        this.xBu = void 0
    }
    GetLayerType()
    {
        return 4
    }
    HandlePress(t, s)
    {
        if (this.Aia) switch (t)
        {
            case InputEnums_1.EInputAction.跳跃:
                return this.Aia.跳跃按下(s);
            case InputEnums_1.EInputAction.攀爬:
                return this.Aia.攀爬按下(s);
            case InputEnums_1.EInputAction.走跑切换:
                return this.Aia.走跑切换按下(s);
            case InputEnums_1.EInputAction.攻击:
                return this.Aia.攻击按下(s);
            case InputEnums_1.EInputAction.闪避:
                return this.Aia.闪避按下(s);
            case InputEnums_1.EInputAction.技能1:
                return this.Aia.技能1按下(s);
            case InputEnums_1.EInputAction.幻象1:
                return this.Aia.幻象1按下(s);
            case InputEnums_1.EInputAction.大招:
                return this.Aia.大招按下(s);
            case InputEnums_1.EInputAction.幻象2:
                return this.Aia.幻象2按下(s);
            case InputEnums_1.EInputAction.切换角色1:
                return this.Aia.切换角色1按下(s);
            case InputEnums_1.EInputAction.切换角色2:
                return this.Aia.切换角色2按下(s);
            case InputEnums_1.EInputAction.切换角色3:
                return this.Aia.切换角色3按下(s);
            case InputEnums_1.EInputAction.瞄准:
                return this.Aia.瞄准按下(s);
            case InputEnums_1.EInputAction.通用交互:
                return this.Aia.通用交互按下(s)
        }
    }
    HandleRelease(t, s)
    {
        if (this.Aia) switch (t)
        {
            case InputEnums_1.EInputAction.跳跃:
                return this.Aia.跳跃抬起(s);
            case InputEnums_1.EInputAction.攀爬:
                return this.Aia.攀爬抬起(s);
            case InputEnums_1.EInputAction.走跑切换:
                return this.Aia.走跑切换抬起(s);
            case InputEnums_1.EInputAction.攻击:
                return this.Aia.攻击抬起(s);
            case InputEnums_1.EInputAction.闪避:
                return this.Aia.闪避抬起(s);
            case InputEnums_1.EInputAction.技能1:
                return this.Aia.技能1抬起(s);
            case InputEnums_1.EInputAction.幻象1:
                return this.Aia.幻象1抬起(s);
            case InputEnums_1.EInputAction.大招:
                return this.Aia.大招抬起(s);
            case InputEnums_1.EInputAction.幻象2:
                return this.Aia.幻象2抬起(s);
            case InputEnums_1.EInputAction.切换角色1:
                return this.Aia.切换角色1抬起(s);
            case InputEnums_1.EInputAction.切换角色2:
                return this.Aia.切换角色2抬起(s);
            case InputEnums_1.EInputAction.切换角色3:
                return this.Aia.切换角色3抬起(s);
            case InputEnums_1.EInputAction.瞄准:
                return this.Aia.瞄准抬起(s)
        }
    }
    HandleHold(t, s)
    {
        if (this.Aia) switch (t)
        {
            case InputEnums_1.EInputAction.跳跃:
                return this.Aia.跳跃长按(s);
            case InputEnums_1.EInputAction.攀爬:
                return this.Aia.攀爬长按(s);
            case InputEnums_1.EInputAction.走跑切换:
                return this.Aia.走跑切换长按(s);
            case InputEnums_1.EInputAction.攻击:
                return this.Aia.攻击长按(s);
            case InputEnums_1.EInputAction.闪避:
                return this.Aia.闪避长按(s);
            case InputEnums_1.EInputAction.技能1:
                return this.Aia.技能1长按(s);
            case InputEnums_1.EInputAction.幻象1:
                return this.Aia.幻象1长按(s);
            case InputEnums_1.EInputAction.大招:
                return this.Aia.大招长按(s);
            case InputEnums_1.EInputAction.幻象2:
                return this.Aia.幻象2长按(s);
            case InputEnums_1.EInputAction.切换角色1:
                return this.Aia.切换角色1长按(s);
            case InputEnums_1.EInputAction.切换角色2:
                return this.Aia.切换角色2长按(s);
            case InputEnums_1.EInputAction.切换角色3:
                return this.Aia.切换角色3长按(s);
            case InputEnums_1.EInputAction.锁定目标:
                return this.Aia.锁定目标长按(s);
            case InputEnums_1.EInputAction.瞄准:
                return this.Aia.瞄准长按(s)
        }
    }
    DispatchPressEvent(t, s)
    {
        if (!this.Aia) return !1;
        switch (t)
        {
            case InputEnums_1.EInputAction.跳跃:
                this.Aia.跳跃按下事件(s), EventSystem_1.EventSystem.EmitWithTarget(this, EventDefine_1.EEventName.VehicleInputLayerPress, t);
                break;
            case InputEnums_1.EInputAction.攀爬:
                this.Aia.攀爬按下事件(s);
                break;
            case InputEnums_1.EInputAction.走跑切换:
                this.Aia.走跑切换按下事件(s);
                break;
            case InputEnums_1.EInputAction.攻击:
                this.Aia.攻击按下事件(s);
                break;
            case InputEnums_1.EInputAction.闪避:
                this.Aia.闪避按下事件(s);
                break;
            case InputEnums_1.EInputAction.技能1:
                this.Aia.技能1按下事件(s);
                break;
            case InputEnums_1.EInputAction.幻象1:
                this.Aia.幻象1按下事件(s);
                break;
            case InputEnums_1.EInputAction.大招:
                this.Aia.大招按下事件(s);
                break;
            case InputEnums_1.EInputAction.幻象2:
                this.Aia.幻象2按下事件(s);
                break;
            case InputEnums_1.EInputAction.切换角色1:
                this.Aia.切换角色1按下事件(s);
                break;
            case InputEnums_1.EInputAction.切换角色2:
                this.Aia.切换角色2按下事件(s);
                break;
            case InputEnums_1.EInputAction.切换角色3:
                this.Aia.切换角色3按下事件(s);
                break;
            case InputEnums_1.EInputAction.锁定目标:
                this.Aia.锁定目标按下事件(s);
                break;
            case InputEnums_1.EInputAction.瞄准:
                this.Aia.瞄准按下事件(s)
        }
        return !0
    }
    DispatchReleaseEvent(t, s)
    {
        if (!this.Aia) return !1;
        switch (t)
        {
            case InputEnums_1.EInputAction.跳跃:
                this.Aia.跳跃抬起事件(s), EventSystem_1.EventSystem.EmitWithTarget(this, EventDefine_1.EEventName.VehicleInputLayerRelease, t);
                break;
            case InputEnums_1.EInputAction.攀爬:
                this.Aia.攀爬抬起事件(s);
                break;
            case InputEnums_1.EInputAction.走跑切换:
                this.Aia.走跑切换抬起事件(s);
                break;
            case InputEnums_1.EInputAction.攻击:
                this.Aia.攻击抬起事件(s);
                break;
            case InputEnums_1.EInputAction.闪避:
                this.Aia.闪避抬起事件(s);
                break;
            case InputEnums_1.EInputAction.技能1:
                this.Aia.技能1抬起事件(s);
                break;
            case InputEnums_1.EInputAction.幻象1:
                this.Aia.幻象1抬起事件(s);
                break;
            case InputEnums_1.EInputAction.大招:
                this.Aia.大招抬起事件(s);
                break;
            case InputEnums_1.EInputAction.幻象2:
                this.Aia.幻象2抬起事件(s);
                break;
            case InputEnums_1.EInputAction.切换角色1:
                this.Aia.切换角色1抬起事件(s);
                break;
            case InputEnums_1.EInputAction.切换角色2:
                this.Aia.切换角色2抬起事件(s);
                break;
            case InputEnums_1.EInputAction.切换角色3:
                this.Aia.切换角色3抬起事件(s);
                break;
            case InputEnums_1.EInputAction.锁定目标:
                this.Aia.锁定目标抬起事件(s);
                break;
            case InputEnums_1.EInputAction.瞄准:
                this.Aia.瞄准抬起事件(s)
        }
        return !0
    }
    GetBpInputComp()
    {
        return this.Aia
    }
    SetBpInputComp(t)
    {
        this.Aia = t
    }
    ResetBpInputComp()
    {
        this.Aia = this.xBu
    }
}
exports.VehicleInputLayer = VehicleInputLayer;
//# sourceMappingURL=VehicleInputLayer.js.map
