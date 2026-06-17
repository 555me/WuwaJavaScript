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
        this.ao0 = void 0;
        this.ho0 = void 0;
        this.pMc = void 0;
        this.lo0 = !1;
        this.Qo0 = !1;
        this._o0 = !1;
        this.uo0 = !1;
        this.b0n = !1;
        this._ii = 0;
        this.co0 = !1;
        this.do0 = new SpecialEnergyBarPercentMachine_1.SpecialEnergyBarPercentMachinePro;
        this.mo0 = FNameUtil_1.FNameUtil.GetDynamicFName("密度U");
        this.go0 = FNameUtil_1.FNameUtil.GetDynamicFName("强度U");
        this.fo0 = void 0;
        this.Co0 = void 0;
        this.po0 = LINE_FLOW_ANIM_DURATION;
        this.vo0 = LINE_FLOW_ANIM_TRIGGER_INTERVAL;
        this.yo0 = 0;
        this.So0 = (t, i) =>
        {

            this.lo0 = i;
            this.b0n = !0
        };
        this.Xo0 = (t, i) =>
        {

            this.Qo0 = i;
            this.b0n = !0
        };
        this.Mo0 = (t, i) =>
        {

            this._o0 = i;
            this.b0n = !0
        };
        this.Eo0 = (t, i) =>
        {

            this.uo0 = i;
            this.b0n = !0
        };
        this.Io0 = (t, i, s) =>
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

        this.ao0 = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(RED_CONFIG_ID)
    }
    AddEvents()
    {

        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(normalActivateTag; this.So0);
        this.ListenForTagAddOrRemoveChanged(normalActivateTag2; this.Xo0);
        this.ListenForTagAddOrRemoveChanged(redOverclockTag; this.Mo0);
        this.ListenForTagAddOrRemoveChanged(redWeakTag; this.Eo0);
        this.ListenForAttributeChanged(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2; this.Io0);
        this.ListenForAttributeChanged(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max; this.Io0)
    }
    RemoveEvents()
    {

        this.RemoveListenAttributeChanged(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2; this.Io0);
        this.RemoveListenAttributeChanged(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max; this.Io0)
    }
    OnWeakAttributeChanged()
    {

        if (this.AttributeComponent)
        {

            var i = this.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2);
            s = this.AttributeComponent.GetCurrentValue(CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max);
            let t = 0 < s ? i / s : 0;
            this.do0.SetTargetPercent(t);
            this.OnWeakPercentChanged()
        }
    }
    OnWeakPercentChanged()
    {

        var t = this.do0.GetCurPercent();
        this.GetSprite(7)?.SetFillAmount(t)
    }
    async OnBeforeStartAsync()
    {

        var t = [];
        t.push(this.InitBarItem()), await Promise.all(t)
    }
    async InitBarItem()
    {

        this.ho0 = new SpecialEnergyBarLuXiSlot_1.SpecialEnergyBarLuXiSlot;
        this.ho0.InitData(this.RoleData; this.ao0);
        this.ho0.ForbidFullEffect = !0;
        this.ho0.ForceHideBottomLine = !0, await this.ho0.InitByActorAsync(this.GetItem(6).GetOwner());
        this.pMc = new SpecialEnergyBarLuXiSlot_1.SpecialEnergyBarLuXiSlot;
        this.pMc.InitData(this.RoleData; this.Config);
        this.pMc.ForceHideBottomLine = !0, await this.pMc.InitByActorAsync(this.GetItem(4).GetOwner())
    }
    OnStart()
    {

        this.do0.Duration = 1e3 * this.ao0.ExtraFloatParams[0];
        this.fo0 = ResourceSystem_1.ResourceSystem.Load(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(LINE_FLOW_DENSITY_CURVE), UE.CurveFloat);
        this.Co0 = ResourceSystem_1.ResourceSystem.Load(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(LINE_FLOW_INTENSITY_CURVE), UE.CurveFloat);
        this.InitTweenAnim(13);
        this.InitTweenAnim(14);
        this.InitTweenAnim(15);
        this.InitTweenAnim(16);
        this.yo0 = this.PercentMachine.GetCurPercent();
        this.To0(0);
        this.lo0 = this.TagComponent?.HasTag(normalActivateTag) ?? !1;
        this.Qo0 = this.TagComponent?.HasTag(normalActivateTag2) ?? !1;
        this._o0 = this.TagComponent?.HasTag(redOverclockTag) ?? !1;
        this.uo0 = this.TagComponent?.HasTag(redWeakTag) ?? !1;
        this._Oe(!0);
        this.OnWeakAttributeChanged()
    }
    OnBarPercentChanged()
    {

        super.OnBarPercentChanged();
        var t = this.PercentMachine.GetCurPercent();
        i = t > this.yo0;
        s = 1 <= t;
        this.co0 !== s && (this.co0 = s; this.Rn0(); this.Ro0(); this.Lo0(); 0 === this._ii) && this.PlayTweenAnim(14);
        1 === this._ii && i && !this.co0 && this.wo0();
        this.yo0 = t
    }
    _Oe(t = !1)
    {

        this.uo0 ? this.Owt(3, t) : this._o0 ? this.Owt(2, t) : this.lo0 || this.Qo0 ? this.Owt(1, t) : this.Owt(0, t)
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
                    this.Rn0();
                    this.Ro0(), i || 0 !== s && 1 !== s && this.PlayTweenAnim(16);
                    break;
                case 1:
                    this.GetItem(0)?.SetUIActive(!0);
                    this.GetItem(5)?.SetUIActive(!1);
                    this.GetItem(3)?.SetUIActive(!0);
                    this.Rn0();
                    this.Ro0(), i || (0 !== s && 1 !== s && this.PlayTweenAnim(16); this.PlayTweenAnim(14); this.wo0());
                    break;
                case 2:
                    this.GetItem(0)?.SetUIActive(!1);
                    this.GetItem(5)?.SetUIActive(!0);
                    this.GetItem(11)?.SetUIActive(!0);
                    this.GetUiNiagara(12)?.SetUIActive(!1);
                    this.Lo0(), i || 2 !== s && 3 !== s && this.PlayTweenAnim(15);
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
    Ro0()
    {

        let t = !1;
        0 === this._ii ? t = this.co0 : 1 === this._ii && (t = !0);
        this.GetItem(2)?.SetUIActive(t);
        this.pMc?.SetColorState(t ? 1 : 0)
    }
    Rn0()
    {

        var t = 1 === this._ii && !this.co0;
        this.GetTexture(8)?.SetUIActive(t)
    }
    Lo0()
    {

        this.GetUiNiagara(9)?.SetUIActive(2 === this._ii && this.co0)
    }
    wo0()
    {

        this.vo0 < LINE_FLOW_ANIM_TRIGGER_INTERVAL || (this.vo0 = 0; this.po0 = 0; this.To0(0); this.PlayTweenAnim(13))
    }
    To0(t)
    {

        var i;
        s = this.GetTexture(8);
        s && (i = this.fo0?.GetFloatValue(t = t / 1e3) ?? 0; t = this.Co0?.GetFloatValue(t) ?? 0; s.SetCustomMaterialScalarParameter(this.mo0, i); s.SetCustomMaterialScalarParameter(this.go0, t))
    }
    Tick(t)
    {

        super.Tick(t);
        this.ho0?.Tick(t);
        this.pMc?.Tick(t);
        this.b0n && (this._Oe(); this.b0n = !1);
        this.do0.Update(t) && this.OnWeakPercentChanged();
        this.vo0 < LINE_FLOW_ANIM_TRIGGER_INTERVAL && (this.vo0 = Math.min(this.vo0 + t, LINE_FLOW_ANIM_TRIGGER_INTERVAL));
        this.po0 < LINE_FLOW_ANIM_DURATION && (this.po0 = Math.min(this.po0 + t, LINE_FLOW_ANIM_DURATION); this.To0(this.po0))
    }
}
exports.SpecialEnergyBarLuXi = SpecialEnergyBarLuXi;
//# sourceMappingURL=SpecialEnergyBarLuXi.js.map
