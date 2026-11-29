"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.ExtraInputLayer = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../../Core/Common/Log");
Stats_1 = require("../../../../../../../Core/Common/Stats");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
InputEnums_1 = require("../../../../../../Input/InputEnums");
InputLayer_1 = require("../../../../../../Input/InputLayer");
InputDefine_1 = require("../InputLayerFunction/InputDefine");
class ExtraInputLayer extends InputLayer_1.InputLayer
{
    constructor()
    {
        super(...arguments);
        this.Aia = void 0;
        this.Vjd = !1;
        this.vq = !0;
        this.yrE = void 0
    }
    static GetBpInputClassPath(t)
    {
        t = t.Entity;
        if (t)
        {
            var t = t.GetComponent(244);
            s = t?.GetCharacterLoadTypeList();
            e = t?.GetFightInfo()?.BpInputMap;
            if (s && e)
                for (const u of s)
                {
                    var n = e.Get(u)?.AssetPathName.toString() ?? "";
                    if (n && "None" !== n) return n
                }
        }
    }
    Init(t, s)
    {
        const e = t.Entity;
        this.Vjd = !0;
        const n = e.GetComponent(3).Actor;
        ResourceSystem_1.ResourceSystem.LoadAsync(s, UE.Class; t =>
        {
            t ? (this.Aia = n.AddComponentByClass(t, !1, MathUtils_1.MathUtils.DefaultTransform, !1); this.Aia.OwnerActor = n) : Log_1.Log.CheckError() && Log_1.Log.Error("Input", 68, "[ExtraInputLayer]加载BpInput失败", ["EntityId", e.Id])
        });
        e.GetComponent(325)?.IsMorphing() ? this.vq = !1 : this.vq = !0
    }
    Clear()
    {
        this.Aia = void 0;
        this.yrE?.clear()
    }
    GetLayerType()
    {
        return 2
    }
    HandlePress(s, e)
    {
        if (this.Aia && this.vq)
        {
            ExtraInputLayer.b0l.Start();
            let t = void 0;
            switch (s)
            {
                case InputEnums_1.EInputAction.跳跃:
                    t = this.Aia.跳跃按下(e);
                    break;
                case InputEnums_1.EInputAction.攀爬:
                    t = this.Aia.攀爬按下(e);
                    break;
                case InputEnums_1.EInputAction.走跑切换:
                    t = this.Aia.走跑切换按下(e);
                    break;
                case InputEnums_1.EInputAction.攻击:
                    t = this.Aia.攻击按下(e);
                    break;
                case InputEnums_1.EInputAction.闪避:
                    t = this.Aia.闪避按下(e);
                    break;
                case InputEnums_1.EInputAction.技能1:
                    t = this.Aia.技能1按下(e);
                    break;
                case InputEnums_1.EInputAction.幻象1:
                    t = this.Aia.幻象1按下(e);
                    break;
                case InputEnums_1.EInputAction.大招:
                    t = this.Aia.大招按下(e);
                    break;
                case InputEnums_1.EInputAction.幻象2:
                    t = this.Aia.幻象2按下(e);
                    break;
                case InputEnums_1.EInputAction.切换角色1:
                    t = this.Aia.切换角色1按下(e);
                    break;
                case InputEnums_1.EInputAction.切换角色2:
                    t = this.Aia.切换角色2按下(e);
                    break;
                case InputEnums_1.EInputAction.切换角色3:
                    t = this.Aia.切换角色3按下(e);
                    break;
                case InputEnums_1.EInputAction.瞄准:
                    t = this.Aia.瞄准按下(e);
                    break;
                case InputEnums_1.EInputAction.通用交互:
                    t = this.Aia.通用交互按下(e)
            }
            return ExtraInputLayer.b0l.Stop(), t && 0 !== t.CommandType || !this.IsBpInputCompSwallowCommand(s, 1, 0) ? t : ExtraInputLayer.GetSwallowCommand()
        }
    }
    HandleRelease(s, e)
    {
        if (this.Aia && this.vq)
        {
            ExtraInputLayer.q0l.Start();
            let t = void 0;
            switch (s)
            {
                case InputEnums_1.EInputAction.跳跃:
                    t = this.Aia.跳跃抬起(e);
                    break;
                case InputEnums_1.EInputAction.攀爬:
                    t = this.Aia.攀爬抬起(e);
                    break;
                case InputEnums_1.EInputAction.走跑切换:
                    t = this.Aia.走跑切换抬起(e);
                    break;
                case InputEnums_1.EInputAction.攻击:
                    t = this.Aia.攻击抬起(e);
                    break;
                case InputEnums_1.EInputAction.闪避:
                    t = this.Aia.闪避抬起(e);
                    break;
                case InputEnums_1.EInputAction.技能1:
                    t = this.Aia.技能1抬起(e);
                    break;
                case InputEnums_1.EInputAction.幻象1:
                    t = this.Aia.幻象1抬起(e);
                    break;
                case InputEnums_1.EInputAction.大招:
                    t = this.Aia.大招抬起(e);
                    break;
                case InputEnums_1.EInputAction.幻象2:
                    t = this.Aia.幻象2抬起(e);
                    break;
                case InputEnums_1.EInputAction.切换角色1:
                    t = this.Aia.切换角色1抬起(e);
                    break;
                case InputEnums_1.EInputAction.切换角色2:
                    t = this.Aia.切换角色2抬起(e);
                    break;
                case InputEnums_1.EInputAction.切换角色3:
                    t = this.Aia.切换角色3抬起(e);
                    break;
                case InputEnums_1.EInputAction.瞄准:
                    t = this.Aia.瞄准抬起(e)
            }
            return ExtraInputLayer.q0l.Stop(), t && 0 !== t.CommandType || !this.IsBpInputCompSwallowCommand(s, 2, 0) ? t : ExtraInputLayer.GetSwallowCommand()
        }
    }
    HandleHold(s, e)
    {
        if (this.Aia && this.vq)
        {
            let t = void 0;
            switch (s)
            {
                case InputEnums_1.EInputAction.跳跃:
                    t = this.Aia.跳跃长按(e);
                    break;
                case InputEnums_1.EInputAction.攀爬:
                    t = this.Aia.攀爬长按(e);
                    break;
                case InputEnums_1.EInputAction.走跑切换:
                    t = this.Aia.走跑切换长按(e);
                    break;
                case InputEnums_1.EInputAction.攻击:
                    t = this.Aia.攻击长按(e);
                    break;
                case InputEnums_1.EInputAction.闪避:
                    t = this.Aia.闪避长按(e);
                    break;
                case InputEnums_1.EInputAction.技能1:
                    t = this.Aia.技能1长按(e);
                    break;
                case InputEnums_1.EInputAction.幻象1:
                    t = this.Aia.幻象1长按(e);
                    break;
                case InputEnums_1.EInputAction.大招:
                    t = this.Aia.大招长按(e);
                    break;
                case InputEnums_1.EInputAction.幻象2:
                    t = this.Aia.幻象2长按(e);
                    break;
                case InputEnums_1.EInputAction.切换角色1:
                    t = this.Aia.切换角色1长按(e);
                    break;
                case InputEnums_1.EInputAction.切换角色2:
                    t = this.Aia.切换角色2长按(e);
                    break;
                case InputEnums_1.EInputAction.切换角色3:
                    t = this.Aia.切换角色3长按(e);
                    break;
                case InputEnums_1.EInputAction.锁定目标:
                    t = this.Aia.锁定目标长按(e);
                    break;
                case InputEnums_1.EInputAction.瞄准:
                    t = this.Aia.瞄准长按(e)
            }
            return t && 0 !== t.CommandType || !this.IsBpInputCompSwallowCommand(s, 3, 0) ? t : ExtraInputLayer.GetSwallowCommand()
        }
    }
    DispatchPressEvent(t, s)
    {
        if (!this.Aia || !this.vq) return !1;
        if (!this.IsBpInputCompSwallowCommand(t, 1, 1)) return !1;
        switch (t)
        {
            case InputEnums_1.EInputAction.跳跃:
                this.Aia.跳跃按下事件(s);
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
        if (!this.Aia || !this.vq) return !1;
        if (!this.IsBpInputCompSwallowCommand(t, 2, 1)) return !1;
        switch (t)
        {
            case InputEnums_1.EInputAction.跳跃:
                this.Aia.跳跃抬起事件(s);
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
    IsValid()
    {
        return this.Vjd
    }
    GetBpInputComp()
    {
        return this.Aia && this.vq ? this.Aia : void 0
    }
    SetEnable(t)
    {
        this.vq = t
    }
    GetBpInputCompSwallowMode()
    {
        return this.Aia && this.vq ? this.Aia.输入蓝图覆盖模式 : 2
    }
    IsBpInputCompSwallowCommand(t, s, e)
    {
        var n = this.GetBpInputCompSwallowMode();
        return 0 === n || 1 === e ? this.SrE(t, s, e) : 1 === n
    }
    SrE(t, s, e)
    {
        if (!this.Aia || !this.vq) return !1;
        this.yrE || (this.yrE = new Map);
        let n = this.yrE.get(e);
        u = (n || (n = new Map; this.yrE.set(e, n)), n.get(s));
        if (u)
        {
            if (u.has(t)) return u.get(t)
        }
        else u = new Map, n.set(s, u);
        let a = void 0;
        if (0 === e ? 1 === s ? a = InputDefine_1.inputPressFunctionNames.get(t) : 2 === s ? a = InputDefine_1.inputReleaseFunctionNames.get(t) : 3 === s && (a = InputDefine_1.inputHoldFunctionNames.get(t)) : 1 === e && (1 === s ? a = InputDefine_1.inputPressEventFunctionNames.get(t) : 2 === s && (a = InputDefine_1.inputReleaseEventFunctionNames.get(t))), !a) return Log_1.Log.CheckDebug() && Log_1.Log.Debug("Input", 68, "[ExtraInputLayer]IsSwallowByOverride 找不到函数名", ["funcType", e], ["action", t], ["state", s]), u.set(t, !1), !1;
        ExtraInputLayer.LWS.Start();
        e = UE.KuroStaticLibrary.HasBlueprintOverrideFunction(this.Aia.GetClass(), a);
        return ExtraInputLayer.LWS.Stop(), u.set(t, e), e
    }
}(exports.ExtraInputLayer = ExtraInputLayer).b0l = Stats_1.Stat.Create("ExtraInputLayer.HandlePress");
ExtraInputLayer.q0l = Stats_1.Stat.Create("ExtraInputLayer.HandleRelease");
ExtraInputLayer.LWS = Stats_1.Stat.Create("ExtraInputLayer.OverrideQuery");
//# sourceMappingURL=ExtraInputLayer.js.map
