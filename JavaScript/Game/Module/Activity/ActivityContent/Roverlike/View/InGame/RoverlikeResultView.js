"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.RoverlikeResultView = void 0;
const UE = require("ue");
CommonDefine_1 = require("../../../../../../../Core/Define/CommonDefine");
Protocol_1 = require("../../../../../../../Core/Define/Net/Protocol");
MathUtils_1 = require("../../../../../../../Core/Utils/MathUtils");
StringUtils_1 = require("../../../../../../../Core/Utils/StringUtils");
TimeUtil_1 = require("../../../../../../Common/TimeUtil");
ConfigManager_1 = require("../../../../../../Manager/ConfigManager");
ControllerHolder_1 = require("../../../../../../Manager/ControllerHolder");
UiViewBase_1 = require("../../../../../../Ui/Base/UiViewBase");
GenericLayout_1 = require("../../../../../Util/Layout/GenericLayout");
LguiUtil_1 = require("../../../../../Util/LguiUtil");
ActivityControllerHolder_1 = require("../../../../ActivityControllerHolder");
RoverlikeInstanceData_1 = require("../../Data/RoverlikeInstanceData");
RoverlikeLootGainEntry_1 = require("../../Data/RoverlikeLootGainEntry");
RoverlikeBlessingCardItem_1 = require("../Card/RoverlikeBlessingCardItem");
RoverlikePropCardItem_1 = require("../Card/RoverlikePropCardItem");
RoverlikeReinforcementCardItem_1 = require("../Card/RoverlikeReinforcementCardItem");
RoverlikeLootItem_1 = require("../Loot/Item/RoverlikeLootItem");
RoverlikeDataItem_1 = require("./Item/RoverlikeDataItem");
RoverlikeRewardItem_1 = require("./Item/RoverlikeRewardItem");
RoverlikeSettleBlessingPanel_1 = require("./Item/RoverlikeSettleBlessingPanel");
RoverlikeSettleItemPanel_1 = require("./Item/RoverlikeSettleItemPanel");
RoverlikeSettleReinforcementPanel_1 = require("./Item/RoverlikeSettleReinforcementPanel");
class RoverlikeResultView extends UiViewBase_1.UiViewBase
{
    constructor()
    {
        super(...arguments);
        this.Vhy = void 0;
        this.Hhy = void 0;
        this.jhy = void 0;
        this.$hy = void 0;
        this.Why = void 0;
        this.ykg = void 0;
        this.Khy = void 0;
        this.iGy = void 0;
        this.rGy = void 0;
        this.oGy = void 0;
        this.nGy = !1;
        this.Qhy = () => new RoverlikeDataItem_1.RoverlikeDataItem;
        this.h8f = () =>
        {
            ControllerHolder_1.ControllerHolder.RoverlikeController.CheckInRoverlike() || this.CloseMe(), ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueExitRequest()
        };
        this.sGy = () =>
        {
            this.GetItem(18)?.SetUIActive(!1);
            this.GetButton(22)?.RootUIComp.SetUIActive(!1)
        };
        this.aGy = e =>
        {
            this.hGy(this.$hy, e);
            this.iGy?.Refresh(
            {
                BlessId: e,
                AllowToggleInteract: !1
            });
            this.bMf(19)
        };
        this.lGy = (e, t) =>
        {
            this.hGy(this.Why, t);
            this.rGy?.Refresh(
            {
                ConfigId: e,
                AllowToggleInteract: !1
            });
            this.bMf(20)
        };
        this._Gy = (e, t) =>
        {
            this.hGy(this.ykg, t);
            this.oGy?.Refresh(
            {
                ConfigId: e,
                IsInGame: !1
            });
            this.bMf(21)
        };
        this.uGy = () =>
        {
            this.$hy?.ClearSelect();
            this.Why?.ClearSelect();
            this.ykg?.ClearSelect();
            this.nGy = !1;
            this.UiViewSequence?.PlayOrReplaySequenceByName("TipClose", !0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UITexture], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UITexture], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIText], [12, UE.UIText], [13, UE.UIGridLayout], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIItem], [22, UE.UIButtonComponent], [23, UE.UIInturnAnimController]];
        this.BtnBindInfo = [[0;
this.h8f], [22;
this.uGy]]
    }
    async OnBeforeStartAsync()
    {
        this.Vhy = new RoverlikeRewardItem_1.RoverlikeRewardItem;
        this.Hhy = new RoverlikeRewardItem_1.RoverlikeRewardItem;
        this.jhy = new RoverlikeLootItem_1.RoverlikeLootItem;
        this.$hy = new RoverlikeSettleBlessingPanel_1.RoverlikeSettleBlessingPanel;
        this.Why = new RoverlikeSettleReinforcementPanel_1.RoverlikeSettleReinforcementPanel;
        this.ykg = new RoverlikeSettleItemPanel_1.RoverlikeSettleItemPanel;
        this.iGy = new RoverlikeBlessingCardItem_1.RoverlikeBlessingCardItem;
        this.rGy = new RoverlikeReinforcementCardItem_1.RoverlikeReinforcementCardItem;
        this.oGy = new RoverlikePropCardItem_1.RoverlikePropCardItem, await Promise.all([this.Vhy.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
this.Hhy.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
this.jhy.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
this.$hy.CreateThenShowByActorAsync(this.GetItem(15).GetOwner());
this.Why.CreateThenShowByActorAsync(this.GetItem(16).GetOwner());
this.ykg.CreateThenShowByActorAsync(this.GetItem(17).GetOwner());
this.iGy.CreateThenShowByActorAsync(this.GetItem(19).GetOwner());
this.rGy.CreateThenShowByActorAsync(this.GetItem(20).GetOwner());
this.oGy.CreateThenShowByActorAsync(this.GetItem(21).GetOwner())]);
        this.Khy = new GenericLayout_1.GenericLayout(this.GetGridLayout(13); this.Qhy; this.GetItem(14).GetOwner())
    }
    OnStart()
    {
        var e = this.OpenParam;
        e && (this.$hy?.BindOnItemClick(this.aGy); this.Why?.BindOnItemClick(this.lGy); this.ykg?.BindOnItemClick(this._Gy); this.mGe(e); this.Ake(e); this.Xhy(e); this.Yhy(e); this.zhy(e); this.GetItem(18)?.SetUIActive(!1); this.GetButton(22)?.RootUIComp.SetUIActive(!1); this.UiViewSequence?.AddSequenceFinishEvent("TipClose"; this.sGy))
    }
    mGe(e)
    {
        var t = e.Mzm !== Protocol_1.Aki.Protocol.Cgv.Proto_RoverRogueInstFinished;
        t = (this.GetItem(9)?.SetUIActive(!t); this.GetItem(10)?.SetUIActive(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), t ? "RoverRogue_EndGame_Defeat" : "RoverRogue_EndGame_Victory"); this.UiViewSequence.StartSequenceName = t ? "Fail" : "Success", ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.GetParamConfig());
        t && (t = t.SettleLevelIcon.get(e.Smv), StringUtils_1.StringUtils.IsEmpty(t) || this.SetTextureShowUntilLoaded(t; this.GetTexture(7)))
    }
    Ake(e)
    {
        var t = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoleTypeConfig(e.koy);
        e = t?.FemaleRoleId === e.Mmv;
        this.GetItem(1)?.SetUIActive(!e);
        this.GetItem(2)?.SetUIActive(e), t && this.SetTextureByPath(t.ResultElementIcon; this.GetTexture(4))
    }
    Xhy(e)
    {
        var t = ConfigManager_1.ConfigManager.RoverlikeConfig.GetInsConfig(e.r6n);
        t = (t && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), t.LevelName), MathUtils_1.MathUtils.LongToNumber(e.uqs) / CommonDefine_1.MILLIONSECOND_PER_SECOND);
        t = (this.GetText(12).SetText(TimeUtil_1.TimeUtil.GetRemainTimeDataFormat6(t)), ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.GetParamConfig());
        this.jqe(this.Vhy, t?.TokenItemId, e.nBs);
        this.jqe(this.Hhy, t?.TalentPointItemId, e.nBs)
    }
    jqe(t, i, r)
    {
        if (i)
        {
            let e = 0;
            for (const s of r)
                if (s.L8n === i)
                {
                    e = s.D8n;
                    break
                } 0 === e ? t?.SetUiActive(!1) : (r = {
                IconPath: (r = ConfigManager_1.ConfigManager.RoverlikeConfig.GetCurrencyConfig(i))?.IconSmall ?? "",
                NameTextId: r?.Title ?? "",
                Num: e
            }, t?.Refresh(r), t?.SetUiActive(!0))
        }
        else t?.SetUiActive(!1)
    }
    Yhy(e)
    {
        var t = [];
        i = {
            NameTextId: "RoverRogue_EndGame_RoomClear",
            ValueText: e.ymv.toString()
        };
        i = (t.push(i),
        {
            NameTextId: "RoverRogue_EndGame_RoomElite",
            ValueText: e.boy.toString()
        });
        i = (t.push(i),
        {
            NameTextId: "RoverRogue_EndGame_RoomBoss",
            ValueText: e.Loy.toString()
        });
        i = (t.push(i),
        {
            NameTextId: "RoverRogue_EndGame_GoldGain",
            ValueText: e.Poy.toString()
        });
        t.push(i);
        this.Khy.RefreshByData(t)
    }
    zhy(e)
    {
        this.$hy?.Refresh(RoverlikeInstanceData_1.RoverlikeInstanceData.SortGainConfigIds(e.Aoy ?? [], Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainBless));
        this.Why?.Refresh(RoverlikeInstanceData_1.RoverlikeInstanceData.SortGainConfigIds(e.Doy ?? [], Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainRoleEnhance));
        this.ykg?.Refresh(RoverlikeInstanceData_1.RoverlikeInstanceData.SortGainConfigIds(e.Uoy ?? [], Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainItem));
        var t = 0 < e.xpy.length;
        this.jhy?.SetUiActive(t), t && (t = new RoverlikeLootGainEntry_1.RoverlikeLootGainEntry(e.xpy[0]); this.jhy?.Refresh(t))
    }
    bMf(e)
    {
        this.GetItem(18)?.SetUIActive(!0);
        this.GetButton(22)?.RootUIComp.SetUIActive(!0);
        this.GetItem(19)?.SetUIActive(19 === e);
        this.GetItem(20)?.SetUIActive(20 === e);
        this.GetItem(21)?.SetUIActive(21 === e);
        this.nGy || this.UiViewSequence?.PlayOrReplaySequenceByName("TipStart", !0);
        this.nGy = !0;
        this.GetUiInturnAnimController(23)?.Play()
    }
    hGy(e, t)
    {
        this.$hy?.ClearSelect();
        this.Why?.ClearSelect();
        this.ykg?.ClearSelect(), e?.SelectByKey(t)
    }
}
exports.RoverlikeResultView = RoverlikeResultView;
//# sourceMappingURL=RoverlikeResultView.js.map
