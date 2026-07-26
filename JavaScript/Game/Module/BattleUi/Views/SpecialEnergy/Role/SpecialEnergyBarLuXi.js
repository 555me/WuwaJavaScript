"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarLuXi = void 0;
const UE = require("ue");
Log_1 = require("../../../../../../Core/Common/Log");
ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
ConfigManager_1 = require("../../../../../Manager/ConfigManager");
ModelManager_1 = require("../../../../../Manager/ModelManager");
CharacterAttributeTypes_1 = require("../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase");
SpecialEnergyBarPercentMachine_1 = require("../SpecialEnergyBarPercentMachine");
SpecialEnergyBarLuXiSlot_1 = require("./SpecialEnergyBarLuXiSlot");
RED_CONFIG_ID = 151101;
LINE_FLOW_DENSITY_CURVE = "Curve_LIneFlow01_Luxi";
LINE_FLOW_INTENSITY_CURVE = "Curve_LIneFlow02_Luxi";
LINE_FLOW_ANIM_DURATION = 2e3;
LINE_FLOW_ANIM_TRIGGER_INTERVAL = 2e3;
normalActivateTag = -1648719323;
normalActivateTag2 = 482561010;
redOverclockTag = 897502123;
redWeakTag = 760549065;
class SpecialEnergyBarLuXi extends SpecialEnergyBarBase_1.SpecialEnergyBarBase
{
    constructor()
    {
        super(...arguments);
        this.vA0 = void 0;
        this.yA0 = void 0;
        this.pMc = void 0;
        this.SA0 = !1;
        this.kx0 = !1;
        this.MA0 = !1;
        this.EA0 = !1;
        this.b0n = !1;
        this._ii = 0;
        this.IA0 = !1;
        this.TA0 = new SpecialEnergyBarPercentMachine_1.SpecialEnergyBarPercentMachinePro;
        this.RA0 = FNameUtil_1.FNameUtil.GetDynamicFName("密度U");
        this.LA0 = FNameUtil_1.FNameUtil.GetDynamicFName("强度U");
        this.wA0 = void 0;
        this.bA0 = void 0;
        this.PA0 = LINE_FLOW_ANIM_DURATION;
        this.AA0 = LINE_FLOW_ANIM_TRIGGER_INTERVAL;
        this.UA0 = 0;
        this.DA0 = (t, i) =>
        {
            this.SA0 = i;
            this.b0n = !0
        };
        this.qx0 = (t, i) =>
        {
            this.kx0 = i;
            this.b0n = !0
        };
        this.xA0 = (t, i) =>
        {
            this.MA0 = i;
            this.b0n = !0
        };
        this.BA0 = (t, i) =>
        {
            this.EA0 = i;
            this.b0n = !0
        };
        this.kA0 = (t, i, s) =>
        {
            this.OnWeakAttributeChanged()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UISprite], [8, UE.UITexture], [9, UE.UINiagara], [10, UE.UINiagara], [11, UE.UIItem], [12, UE.UINiagara], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem]]
    }
    OnInitData()
    {
        this.vA0 = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(RED_CONFIG_ID)
    }
    AddEvents()
    {
        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(normalActivateTag; this.DA0);
        this.ListenForTagAddOrRemoveChanged(normalActivateTag2; this.qx0);
        this.ListenForTagAddOrRemoveChanged(redOverclockTag; this.xA0);
        this.ListenForTagAddOrRemoveChanged(redWeakTag; this.BA0);
        this.ListenForAttributeChanged(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2; this.kA0);
        this.ListenForAttributeChanged(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max; this.kA0)
    }
    RemoveEvents()
    {
        this.RemoveListenAttributeChanged(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2; this.kA0);
        this.RemoveListenAttributeChanged(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max; this.kA0)
    }
    OnWeakAttributeChanged()
    {
        if (this.AttributeComponent)
        {
            var i = this.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2);
            s = this.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max);
            let t = 0 < s ? i / s : 0;
            this.TA0.SetTargetPercent(t);
            this.OnWeakPercentChanged()
        }
    }
    OnWeakPercentChanged()
    {
        var t = this.TA0.GetCurPercent();
        this.GetSprite(7)?.SetFillAmount(t)
    }
    async OnBeforeStartAsync()
    {
        var t = [];
        t.push(this.InitBarItem()), await Promise.all(t)
    }
    async InitBarItem()
    {
        this.yA0 = new SpecialEnergyBarLuXiSlot_1.SpecialEnergyBarLuXiSlot;
        this.yA0.InitData(this.RoleData; this.vA0);
        this.yA0.ForbidFullEffect = !0;
        this.yA0.ForceHideBottomLine = !0, await this.yA0.InitByActorAsync(this.GetItem(6).GetOwner());
        this.pMc = new SpecialEnergyBarLuXiSlot_1.SpecialEnergyBarLuXiSlot;
        this.pMc.InitData(this.RoleData; this.Config);
        this.pMc.ForceHideBottomLine = !0, await this.pMc.InitByActorAsync(this.GetItem(4).GetOwner())
    }
    OnStart()
    {
        this.TA0.Duration = 1e3 * this.vA0.ExtraFloatParams[0];
        this.wA0 = ResourceSystem_1.ResourceSystem.Load(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(LINE_FLOW_DENSITY_CURVE), UE.CurveFloat);
        this.bA0 = ResourceSystem_1.ResourceSystem.Load(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(LINE_FLOW_INTENSITY_CURVE), UE.CurveFloat);
        this.InitTweenAnim(13);
        this.InitTweenAnim(14);
        this.InitTweenAnim(15);
        this.InitTweenAnim(16);
        this.UA0 = this.PercentMachine.GetCurPercent();
        this.qA0(0);
        this.SA0 = this.TagComponent?.HasTag(normalActivateTag) ?? !1;
        this.kx0 = this.TagComponent?.HasTag(normalActivateTag2) ?? !1;
        this.MA0 = this.TagComponent?.HasTag(redOverclockTag) ?? !1;
        this.EA0 = this.TagComponent?.HasTag(redWeakTag) ?? !1;
        this._Oe(!0);
        this.OnWeakAttributeChanged()
    }
    OnBarPercentChanged()
    {
        super.OnBarPercentChanged();
        var t = this.PercentMachine.GetCurPercent();
        i = t > this.UA0;
        s = 1 <= t;
        this.IA0 !== s && (this.IA0 = s; this.gk0(); this.GA0(); this.OA0(); 0 === this._ii) && this.PlayTweenAnim(14);
        1 === this._ii && i && !this.IA0 && this.FA0();
        this.UA0 = t
    }
    _Oe(t = !1)
    {
        this.EA0 ? this.Owt(3, t) : this.MA0 ? this.Owt(2, t) : this.SA0 || this.kx0 ? this.Owt(1, t) : this.Owt(0, t)
    }
    Owt(t; i = !1)
    {
        if (t !== this._ii || i)
        {
            var s = this._ii;
            switch (this._ii = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "露西能量条改变状态", ["state", t]); this._ii)
            {
                case 0:
                    this.GetItem(0)?.SetUIActive(!0);
                    this.GetItem(5)?.SetUIActive(!1);
                    this.GetItem(3)?.SetUIActive(!1);
                    this.gk0();
                    this.GA0(), i || 0 !== s && 1 !== s && this.PlayTweenAnim(16);
                    break;
                case 1:
                    this.GetItem(0)?.SetUIActive(!0);
                    this.GetItem(5)?.SetUIActive(!1);
                    this.GetItem(3)?.SetUIActive(!0);
                    this.gk0();
                    this.GA0(), i || (0 !== s && 1 !== s && this.PlayTweenAnim(16); this.PlayTweenAnim(14); this.FA0());
                    break;
                case 2:
                    this.GetItem(0)?.SetUIActive(!1);
                    this.GetItem(5)?.SetUIActive(!0);
                    this.GetItem(11)?.SetUIActive(!0);
                    this.GetUiNiagara(12)?.SetUIActive(!1);
                    this.OA0(), i || 2 !== s && 3 !== s && this.PlayTweenAnim(15);
                    break;
                case 3:
                    this.GetItem(0)?.SetUIActive(!1);
                    this.GetItem(5)?.SetUIActive(!0);
                    this.GetItem(11)?.SetUIActive(!1);
                    this.GetUiNiagara(12)?.SetUIActive(!0);
                    this.GetUiNiagara(9)?.SetUIActive(!1), i || 2 !== s && 3 !== s && this.PlayTweenAnim(15)
            }
        }
    }
    GA0()
    {
        let t = !1;
        0 === this._ii ? t = this.IA0 : 1 === this._ii && (t = !0);
        this.GetItem(2)?.SetUIActive(t);
        this.pMc?.SetColorState(t ? 1 : 0)
    }
    gk0()
    {
        var t = 1 === this._ii && !this.IA0;
        this.GetTexture(8)?.SetUIActive(t)
    }
    OA0()
    {
        this.GetUiNiagara(9)?.SetUIActive(2 === this._ii && this.IA0)
    }
    FA0()
    {
        this.AA0 < LINE_FLOW_ANIM_TRIGGER_INTERVAL || (this.AA0 = 0; this.PA0 = 0; this.qA0(0); this.PlayTweenAnim(13))
    }
    qA0(t)
    {
        var i;
        s = this.GetTexture(8);
        s && (i = this.wA0?.GetFloatValue(t = t / 1e3) ?? 0; t = this.bA0?.GetFloatValue(t) ?? 0; s.SetCustomMaterialScalarParameter(this.RA0, i); s.SetCustomMaterialScalarParameter(this.LA0, t))
    }
    Tick(t)
    {
        super.Tick(t);
        this.yA0?.Tick(t);
        this.pMc?.Tick(t);
        this.b0n && (this._Oe(); this.b0n = !1);
        this.TA0.Update(t) && this.OnWeakPercentChanged();
        this.AA0 < LINE_FLOW_ANIM_TRIGGER_INTERVAL && (this.AA0 = Math.min(this.AA0 + t, LINE_FLOW_ANIM_TRIGGER_INTERVAL));
        this.PA0 < LINE_FLOW_ANIM_DURATION && (this.PA0 = Math.min(this.PA0 + t, LINE_FLOW_ANIM_DURATION); this.qA0(this.PA0))
    }
}
exports.SpecialEnergyBarLuXi = SpecialEnergyBarLuXi;
//# sourceMappingURL=SpecialEnergyBarLuXi.js.map
