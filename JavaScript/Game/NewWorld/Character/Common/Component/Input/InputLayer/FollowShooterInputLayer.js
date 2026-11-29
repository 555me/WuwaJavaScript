"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.FollowShooterInputLayer = void 0;
const UE = require("ue");
ResourceSystem_1 = require("../../../../../../../Core/Resource/ResourceSystem");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
InputEnums_1 = require("../../../../../../Input/InputEnums");
InputLayer_1 = require("../../../../../../Input/InputLayer");
blockInputTagToActionMap = new Map([[-542518289, InputEnums_1.EInputAction.攻击], [-541178966, InputEnums_1.EInputAction.技能1], [-732810197, InputEnums_1.EInputAction.大招], [-1802431900, InputEnums_1.EInputAction.幻象1], [-1752099043, InputEnums_1.EInputAction.幻象2]]);
class FollowShooterInputLayer extends InputLayer_1.InputLayer
{
    constructor()
    {
        super(...arguments);
        this.orl = void 0;
        this.Aia = void 0;
        this.TsS = void 0;
        this.nrl = new Set;
        this.YY_ = new Array;
        this.zY_ = new Set;
        this.JY_ = (t, e) =>
        {
            t = blockInputTagToActionMap.get(t);
            t && (e ? this.zY_.add(t) : this.zY_.delete(t))
        }
    }
    Start(t)
    {
        this.orl = t;
        this.TsS = t.GetFollowProcessor();
        t = t.Entity;
        const e = t.GetComponent(3)?.Actor;
        e && e.InputComponentClass && ResourceSystem_1.ResourceSystem.LoadAsync(e.InputComponentClass.AssetPathName?.toString(), UE.Class; t =>
        {
            this.Aia = e.AddComponentByClass(t, !1, MathUtils_1.MathUtils.DefaultTransform, !1);
            this.Aia.OwnerActor = e;
            this.TsS.SetBpInputComp(this.Aia)
        });
        var s = t.GetComponent(229);
        if (s)
            for (var [i, r] of blockInputTagToActionMap)
            {
                s.HasTag(i) && this.zY_.add(r);
                r = s.ListenForTagAddOrRemove(i; this.JY_);
                r && this.YY_.push(r)
            }
    }
    RegisterInputAction(t)
    {
        this.nrl.add(t)
    }
    ClearInputActions()
    {
        this.nrl.clear()
    }
    Clear()
    {
        this.orl = void 0;
        this.Aia = void 0;
        this.nrl.clear()
    }
    GetLayerType()
    {
        return 6
    }
    GetBpInputComp(t, e)
    {
        return void 0 !== t && void 0 !== e ? this.srl(t, e) ? this.Aia : void 0 : this.Aia && this.orl?.Active ? this.Aia : void 0
    }
    HandlePress(t, e)
    {
        if (this.srl(t, 1)) return t = this.TsS.HandlePress(t, e);
        this.orl.ExecuteCommand(t);
        FollowShooterInputLayer.GetSwallowCommand()
    }
    HandleHold(t, e)
    {
        if (this.srl(t, 3)) return t = this.TsS.HandleHold(t, e);
        this.orl.ExecuteCommand(t);
        FollowShooterInputLayer.GetSwallowCommand()
    }
    HandleRelease(t, e)
    {
        if (this.srl(t, 2)) return t = this.TsS.HandleRelease(t, e);
        this.orl.ExecuteCommand(t);
        FollowShooterInputLayer.GetSwallowCommand()
    }
    srl(t, e)
    {
        if (!this.Aia) return !1;
        if (!this.orl?.Active) return !1;
        if (this.zY_.has(t)) return !1;
        let s = !1;
        for (var [i, r] of this.nrl)
            if (i === t && r === e)
            {
                s = !0;
                break
            } return !!s && !!this.TsS.IsNeedInput(t, e)
    }
}
exports.FollowShooterInputLayer = FollowShooterInputLayer;
//# sourceMappingURL=FollowShooterInputLayer.js.map
