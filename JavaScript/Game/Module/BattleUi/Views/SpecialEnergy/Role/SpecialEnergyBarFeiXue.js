"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SpecialEnergyBarFeiXue = void 0;
const UE = require("ue");
Info_1 = require("../../../../../../Core/Common/Info");
Log_1 = require("../../../../../../Core/Common/Log");
FNameUtil_1 = require("../../../../../../Core/Utils/FNameUtil");
ModelManager_1 = require("../../../../../Manager/ModelManager");
SpecialEnergyBarBase_1 = require("../SpecialEnergyBarBase");
SpecialEnergyBarKeyItem_1 = require("../SpecialEnergyBarKeyItem");
SpecialEnergyBarFeiXueSlot_1 = require("./SpecialEnergyBarFeiXueSlot");
SpecialEnergyBarFeiXueStampItem_1 = require("./SpecialEnergyBarFeiXueStampItem");
NORMAL_CONFIG_ID = 110802;
MORPH_CONFIG_ID = 110803;
morphTagId = 2062253766;
swordTagIds = [-1782647705, 599362821, -1148449449];
stampTagId = -169524846;
class SpecialEnergyBarFeiXue extends SpecialEnergyBarBase_1.SpecialEnergyBarBase
{

    constructor()
    {

        super(...arguments);
        this.fMc = void 0;
        this.ps1 = void 0;
        this.pMc = void 0;
        this.Ndp = void 0;
        this.yZo = !1;
        this.Vdp = 0;
        this.Hdp = !1;
        this.jdp = -1;
        this.$dp = 0;
        this.fvp = 0;
        this.Wdp = 0;
        this.Kdp = [];
        this.ufC = new UE.Rotator(0, 0, 0);
        this.Qdp = FNameUtil_1.FNameUtil.GetDynamicFName("Flntensity");
        this.Cvp = !1;
        this.Xdp = t =>
        {

            Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "绯雪能量条巫女状态满改变", ["满", t]), t ? (this.StopTweenAnim(22); this.PlayTweenAnim(21)) : (this.StopTweenAnim(21); this.PlayTweenAnim(22))
        };
        this.Ss1 = (t, i) =>
        {

            this.yZo !== i && (this.yZo = i; this.Ydp())
        };
        this.zdp = (t, i) =>
        {

            let s = 0;
            for (let t = swordTagIds.length - 1; 0 <= t; t--)
                if (this.TagComponent.HasTag(swordTagIds[t]))
                {

                    s = t + 1;
                    break
                } var h;
            s !== this.Vdp && (h = this.Vdp; this.Vdp = s; this.Jdp(h))
        };
        this.Zdp = (t, i, s, h) =>
        {

            this.$dp !== t && (this.$dp = t, Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "绯雪能量条buff叠层改变", ["层级";
this.$dp]); this.Cvp = !0)
        }
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UIItem], [10, UE.UISprite], [11, UE.UIItem], [12, UE.UIItem], [13, UE.UIItem], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UITexture], [21, UE.UIItem], [22, UE.UIItem], [23, UE.UIItem], [24, UE.UIItem], [25, UE.UIItem], [26, UE.UIItem], [27, UE.UIItem], [28, UE.UIItem]]
    }
    OnInitData()
    {

        this.fMc = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(NORMAL_CONFIG_ID);
        this.ps1 = ModelManager_1.ModelManager.BattleUiModel.SpecialEnergyBarData.GetSpecialEnergyBarInfo(MORPH_CONFIG_ID)
    }
    async OnBeforeStartAsync()
    {

        var i = [];
        i.push(this.InitBarItem()), i.push(this.InitKeyItem(this.GetItem(18))), i.push(this.InitKeyItemExtra(this.GetItem(19)));
        for (let t = 0; t < 3; t++)
        {

            var s = new SpecialEnergyBarFeiXueStampItem_1.SpecialEnergyBarFeiXueStampItem;
            this.Kdp.push(s), i.push(s.CreateThenShowByActorAsync(this.GetItem(13 + t).GetOwner()))
        }
        await Promise.all(i)
    }
    async InitBarItem()
    {

        this.pMc = new SpecialEnergyBarFeiXueSlot_1.SpecialEnergyBarFeiXueSlot;
        this.pMc.InitData(this.RoleData; this.fMc);
        this.pMc.FullStateChangedCallback = this.Xdp;
        this.pMc.ForceHideBottomLine = !0;
        this.pMc.ForceEffectBasePercent = .27, await this.pMc.InitByActorAsync(this.GetItem(3).GetOwner())
    }
    async InitKeyItemExtra(t)
    {

        Info_1.Info.IsInTouch() || this.ps1.KeyInfoList.length <= 0 || (this.Ndp = new SpecialEnergyBarKeyItem_1.SpecialEnergyBarKeyItem; this.Ndp.SetConfig(this.ps1), await this.Ndp.CreateThenShowByResourceIdAsync("UiItem_EnergyBarHotKey", t))
    }
    OnStart()
    {

        if (this.InitTweenAnim(21); this.InitTweenAnim(22); this.InitTweenAnim(23); this.InitTweenAnim(24); this.InitTweenAnim(25); this.InitTweenAnim(26); this.InitTweenAnim(27); this.InitTweenAnim(28); this.TagComponent)
        {

            this.yZo = this.TagComponent.HasTag(morphTagId);
            this.Vdp = 0;
            for (let t = swordTagIds.length - 1; 0 <= t; t--)
                if (this.TagComponent.HasTag(swordTagIds[t]))
                {

                    this.Vdp = t + 1;
                    break
                } this.$dp = this.TagComponent.GetTagCount(stampTagId)
        }
        else this.yZo = !1;
        this.Vdp = 0;
        this.$dp = 0;
        this.Ydp(!0);
        this.Jdp(-1, !0);
        this.Gdl(!0)
    }
    AddEvents()
    {

        super.AddEvents();
        this.ListenForTagAddOrRemoveChanged(morphTagId; this.Ss1);
        for (const t of swordTagIds) this.ListenForTagAddOrRemoveChanged(t; this.zdp);
        this.ListenForTagCountChanged(stampTagId; this.Zdp)
    }
    OnBarPercentChanged()
    {

        this.Gdl()
    }
    Gdl(t = !1)
    {

        var i = this.PercentMachine.GetCurPercent();
        s = (this.GetSprite(10).SetFillAmount(i); this.ufC.Yaw = 17.7 * i - 8.85; this.GetItem(17));
        s = (s.SetUIRelativeRotation(this.ufC); s.SetUIActive(0 < i && i < 1), Math.floor(3 * i));
        this.Wdp === s && !t || (this.Wdp = s; this.Cvp = !0);
        this.Odl(t)
    }
    OnKeyEnableChanged()
    {

        this.Odl()
    }
    Odl(t = !1)
    {

        var i = this.GetKeyEnable();
        this.KeyItem?.RefreshKeyEnable(i, t)
    }
    Ydp(t = 0)
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "绯雪能量条大招状态改变", ["大招中";
this.yZo]);
        this.GetItem(0).SetUIActive(!this.yZo);
        this.GetItem(4).SetUIActive(this.yZo)
    }
    Jdp(t; i = !1)
    {

        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "绯雪能量条刀身特效改变", ["层级";
this.Vdp]);
        var s = 3 <= this.Vdp;
        this.Hdp === s && !i || (this.Hdp = s; this.GetItem(18).SetUIActive(!s); this.GetItem(19).SetUIActive(s), s ? (this.GetTexture(20).SetCustomMaterialScalarParameter(this.Qdp, .3); this.GetItem(5).SetUIActive(!0); this.StopTweenAnim(28); this.PlayTweenAnim(27)) : (this.GetTexture(20).SetCustomMaterialScalarParameter(this.Qdp, 0), i && this.GetItem(5).SetUIActive(!1); this.StopTweenAnim(27); this.PlayTweenAnim(28))), 0 <= this.jdp && this.StopTweenAnim(this.jdp), i ? (this.GetItem(7).SetUIActive(1 === this.Vdp); this.GetItem(8).SetUIActive(2 === this.Vdp); this.GetItem(9).SetUIActive(3 === this.Vdp); this.GetItem(11).SetUIActive(3 === this.Vdp)) : (this.GetItem(7).SetUIActive(1 === this.Vdp || 2 === this.Vdp); this.GetItem(8).SetUIActive(2 === this.Vdp || 3 === this.Vdp); this.GetItem(9).SetUIActive(3 === this.Vdp || 0 === this.Vdp); this.GetItem(11).SetUIActive(3 === this.Vdp || 0 === this.Vdp));
        this.jdp = SpecialEnergyBarFeiXue.tmp[this.Vdp] ?? -1, 0 <= this.jdp && this.PlayTweenAnim(this.jdp)
    }
    emp()
    {

        var i = Math.max(0; this.Wdp - this.$dp);
        s = this.Wdp - i;
        Log_1.Log.CheckDebug() && Log_1.Log.Debug("Battle", 17, "绯雪能量条印记改变", ["弱化印记", i], ["普通印记", s]);
        for (let t = 0; t < i; t++) this.Kdp[t].SetState(1, !1);
        for (let t = i; t < this.Wdp; t++) this.Kdp[t].SetState(2; this.fvp === s);
        for (let t = this.Wdp; t < this.Kdp.length; t++) this.Kdp[t].SetState(0, !1);
        this.fvp = s
    }
    Tick(t)
    {

        super.Tick(t);
        this.pMc?.Tick(t);
        this.Cvp && (this.emp(); this.Cvp = !1)
    }
}(exports.SpecialEnergyBarFeiXue = SpecialEnergyBarFeiXue).tmp = [26, 23, 24, 25];
//# sourceMappingURL=SpecialEnergyBarFeiXue.js.map
