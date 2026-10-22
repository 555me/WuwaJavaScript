"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.SpecialEnergyBarQingXiao = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
CharacterAttributeTypes_1 = require("../../../../../NewWorld/Character/Common/Component/Abilities/CharacterAttributeTypes");
SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase");
SpecialEnergyBarKeyItem_1 = require("../SpecialEnergyBarKeyItem");
SpecialEnergyBarPercentMachine_1 = require("../SpecialEnergyBarPercentMachine");
SpecialEnergyBarQingXiaoSlot_1 = require("./SpecialEnergyBarQingXiaoSlot");
morphTagId = -360686962;
QIN_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1;
MAX_QIN_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1Max;
JIAN_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2;
MAX_JIAN_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy2Max;
MORPH_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1;
MAX_MORPH_ATTR_ID = CharacterAttributeTypes_1.EAttributeId.Proto_SpecialEnergy1Max;
class SpecialEnergyBarQingXiao extends SpecialEnergyBarBase_1.SpecialEnergyBarBase
{
    constructor()
    {
        super(...arguments);
        this.yRy = new SpecialEnergyBarPercentMachine_1.SpecialEnergyBarPercentMachine;
        this.SRy = void 0;
        this.MRy = void 0;
        this.ERy = !1;
        this.IRy = !1;
        this.TRy = !1;
        this._ii = 2;
        this.gHy = void 0;
        this.fHy = void 0;
        this.VPy = (t, i, s) =>
        {
            0 === this._ii ? this.wRy(t, i, s) : this.PRy(t, i, s)
        };
        this.wRy = (t, i, s) =>
        {
            var e = this.GetQinTargetAttributePercent();
            this.ERy = 1 <= e;
            this.LRy()
        };
        this.bRy = (t, i, s) =>
        {
            var e = this.GetJianTargetAttributePercent();
            this.IRy = 1 <= e;
            this.LRy()
        };
        this.PRy = (t, i, s) =>
        {
            var e = this.GetMorphTargetAttributePercent();
            this.CHy(0 < e && e < 1);
            this.pHy(1 <= e);
            this.MRy?.RefreshKeyEnable(1 <= e, !1);
            this.yRy.SetTargetPercent(e);
            this.DRy()
        };
        this.Ss1 = (t, i) =>
        {
            this.Owt(i ? 1 : 0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UISliderComponent], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UINiagara], [14, UE.UINiagara], [15, UE.UIItem]]
    }
    OnInitData()
    {
        this.yRy.Init(this.GetMorphTargetAttributePercent())
    }
    GetAttributePercent(t, i)
    {
        t = this.AttributeComponent.GetCurrentValue(t);
        i = this.AttributeComponent.GetCurrentValue(i);
        let s = 0 < i ? t / i : 0;
        return s
    }
    GetQinTargetAttributePercent()
    {
        return this.GetAttributePercent(QIN_ATTR_ID, MAX_QIN_ATTR_ID)
    }
    GetJianTargetAttributePercent()
    {
        return this.GetAttributePercent(JIAN_ATTR_ID, MAX_JIAN_ATTR_ID)
    }
    GetMorphTargetAttributePercent()
    {
        return this.GetAttributePercent(MORPH_ATTR_ID, MAX_MORPH_ATTR_ID)
    }
    AddEvents()
    {
        super.AddEvents();
        this.ListenForAttributeChanged(QIN_ATTR_ID; this.VPy);
        this.ListenForAttributeChanged(MAX_QIN_ATTR_ID; this.VPy);
        this.ListenForAttributeChanged(JIAN_ATTR_ID; this.bRy);
        this.ListenForAttributeChanged(MAX_JIAN_ATTR_ID; this.bRy);
        this.ListenForTagAddOrRemoveChanged(morphTagId; this.Ss1)
    }
    CHy(t)
    {
        this.gHy !== t && ((this.gHy = t) ? (this.StopTweenAnim(11); this.PlayTweenAnim(10)) : (this.StopTweenAnim(10); this.PlayTweenAnim(11)))
    }
    pHy(t)
    {
        this.fHy !== t && ((this.fHy = t) ? this.PlayTweenAnim(12) : this.PlayTweenAnim(15))
    }
    LRy(t = !1)
    {
        t && (this.ERy = 1 <= this.GetQinTargetAttributePercent(); this.IRy = 1 <= this.GetJianTargetAttributePercent());
        t = this.IRy && this.ERy;
        this.TRy !== t && (t ? this.PlayTweenAnim(7) : (this.StopTweenAnim(7); this.GetItem(3).SetUIActive(!1); this.GetItem(2).SetAlpha(1); this.GetItem(2).SetUIActive(!0)); this.SRy?.SetKeyEnable(t); this.TRy = t)
    }
    async OnBeforeStartAsync()
    {
        var t = [];
        t.push(this.InitBarItem()), t.push(this.InitMorphKeyItem()), await Promise.all(t)
    }
    async InitBarItem()
    {
        this.SRy = new SpecialEnergyBarQingXiaoSlot_1.SpecialEnergyBarQingXiaoSlot;
        this.SRy.InitData(this.RoleData; this.Config);
        this.SRy.ForceHideBottomLine = !0, await this.SRy.InitByActorAsync(this.GetItem(1).GetOwner())
    }
    async InitMorphKeyItem()
    {
        !this.NeedInitKeyItem || Info_1.Info.IsInTouch() || this.Config.KeyInfoList.length <= 0 || (this.MRy = new SpecialEnergyBarKeyItem_1.SpecialEnergyBarKeyItem; this.MRy.SetConfig(this.Config); this.ExtraKeyItemList.push(this.MRy), await this.MRy.CreateThenShowByResourceIdAsync("UiItem_EnergyBarHotKey"; this.GetItem(6)))
    }
    OnStart()
    {
        this.InitTweenAnim(7);
        this.InitTweenAnim(8);
        this.InitTweenAnim(9);
        this.InitTweenAnim(10);
        this.InitTweenAnim(11);
        this.InitTweenAnim(12);
        this.InitTweenAnim(15);
        this._Oe();
        this.DRy();
        this.LRy(!0);
        this.MRy?.RefreshKeyEnable(1 <= this.GetMorphTargetAttributePercent(), !0)
    }
    _Oe()
    {
        this.TagComponent?.HasTag(morphTagId) ? this.Owt(1) : this.Owt(0)
    }
    Owt(t)
    {
        if (this._ii !== t)
        {
            switch (t)
            {
                case 0:
                    2 !== this._ii && this.StopTweenAnim(8);
                    this.PlayTweenAnim(9);
                    this.GetUiNiagara(13).SetUIActive(!1);
                    this.GetUiNiagara(14).SetUIActive(!1);
                    this.LRy(!1);
                    break;
                case 1:
                    2 !== this._ii && this.StopTweenAnim(9);
                    this.PlayTweenAnim(8);
                    this.GetUiNiagara(13).SetUIActive(!0);
                    this.GetUiNiagara(14).SetUIActive(!0);
                    this.DRy();
                    this.MRy?.RefreshKeyEnable(1 <= this.GetMorphTargetAttributePercent(), !1)
            }
            this.GetItem(6).SetUIActive(1 === t);
            this._ii = t
        }
    }
    DRy()
    {
        var t = this.yRy.GetCurPercent();
        this.GetSlider(5).SetValue(t);
        this.GetUiNiagara(13).SetNiagaraVarFloat("Dissolve", 1 - t);
        this.GetUiNiagara(14).SetNiagaraVarFloat("Dissolve", t)
    }
    Tick(t)
    {
        super.Tick(t);
        this.SRy?.Tick(t);
        this.yRy.Update(t) && this.DRy()
    }
}
exports.SpecialEnergyBarQingXiao = SpecialEnergyBarQingXiao;
//# sourceMappingURL=SpecialEnergyBarQingXiao.js.map
