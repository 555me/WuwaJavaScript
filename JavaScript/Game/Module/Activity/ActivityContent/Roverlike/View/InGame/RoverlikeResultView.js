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
        this.Q1y = void 0;
        this.X1y = void 0;
        this.Y1y = void 0;
        this.z1y = void 0;
        this.J1y = void 0;
        this.ykg = void 0;
        this.Z1y = void 0;
        this.hVy = void 0;
        this.lVy = void 0;
        this._Vy = void 0;
        this.uVy = !1;
        this.e_y = () => new RoverlikeDataItem_1.RoverlikeDataItem;
        this.h8f = () =>
        {
            ControllerHolder_1.ControllerHolder.RoverlikeController.CheckInRoverlike() || this.CloseMe(), ControllerHolder_1.ControllerHolder.RoverlikeController.RoverRogueExitRequest()
        };
        this.cVy = () =>
        {
            this.GetItem(18)?.SetUIActive(!1);
            this.GetButton(22)?.RootUIComp.SetUIActive(!1)
        };
        this.dVy = e =>
        {
            this.mVy(this.z1y, e);
            this.hVy?.Refresh(
            {
                BlessId: e,
                AllowToggleInteract: !1
            });
            this.bMf(19)
        };
        this.gVy = (e, t) =>
        {
            this.mVy(this.J1y, t);
            this.lVy?.Refresh(
            {
                ConfigId: e,
                AllowToggleInteract: !1
            });
            this.bMf(20)
        };
        this.fVy = (e, t) =>
        {
            this.mVy(this.ykg, t);
            this._Vy?.Refresh(
            {
                ConfigId: e,
                IsInGame: !1
            });
            this.bMf(21)
        };
        this.CVy = () =>
        {
            this.z1y?.ClearSelect();
            this.J1y?.ClearSelect();
            this.ykg?.ClearSelect();
            this.uVy = !1;
            this.UiViewSequence?.PlayOrReplaySequenceByName("TipClose", !0)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIButtonComponent], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UITexture], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UITexture], [8, UE.UIText], [9, UE.UIItem], [10, UE.UIItem], [11, UE.UIText], [12, UE.UIText], [13, UE.UIGridLayout], [14, UE.UIItem], [15, UE.UIItem], [16, UE.UIItem], [17, UE.UIItem], [18, UE.UIItem], [19, UE.UIItem], [20, UE.UIItem], [21, UE.UIItem], [22, UE.UIButtonComponent], [23, UE.UIInturnAnimController]];
        this.BtnBindInfo = [[0;
this.h8f], [22;
this.CVy]]
    }
    async OnBeforeStartAsync()
    {
        this.Q1y = new RoverlikeRewardItem_1.RoverlikeRewardItem;
        this.X1y = new RoverlikeRewardItem_1.RoverlikeRewardItem;
        this.Y1y = new RoverlikeLootItem_1.RoverlikeLootItem;
        this.z1y = new RoverlikeSettleBlessingPanel_1.RoverlikeSettleBlessingPanel;
        this.J1y = new RoverlikeSettleReinforcementPanel_1.RoverlikeSettleReinforcementPanel;
        this.ykg = new RoverlikeSettleItemPanel_1.RoverlikeSettleItemPanel;
        this.hVy = new RoverlikeBlessingCardItem_1.RoverlikeBlessingCardItem;
        this.lVy = new RoverlikeReinforcementCardItem_1.RoverlikeReinforcementCardItem;
        this._Vy = new RoverlikePropCardItem_1.RoverlikePropCardItem, await Promise.all([this.Q1y.CreateThenShowByActorAsync(this.GetItem(5).GetOwner());
this.X1y.CreateThenShowByActorAsync(this.GetItem(6).GetOwner());
this.Y1y.CreateThenShowByActorAsync(this.GetItem(3).GetOwner());
this.z1y.CreateThenShowByActorAsync(this.GetItem(15).GetOwner());
this.J1y.CreateThenShowByActorAsync(this.GetItem(16).GetOwner());
this.ykg.CreateThenShowByActorAsync(this.GetItem(17).GetOwner());
this.hVy.CreateThenShowByActorAsync(this.GetItem(19).GetOwner());
this.lVy.CreateThenShowByActorAsync(this.GetItem(20).GetOwner());
this._Vy.CreateThenShowByActorAsync(this.GetItem(21).GetOwner())]);
        this.Z1y = new GenericLayout_1.GenericLayout(this.GetGridLayout(13); this.e_y; this.GetItem(14).GetOwner())
    }
    OnStart()
    {
        var e = this.OpenParam;
        e && (this.z1y?.BindOnItemClick(this.dVy); this.J1y?.BindOnItemClick(this.gVy); this.ykg?.BindOnItemClick(this.fVy); this.mGe(e); this.Ake(e); this.t_y(e); this.i_y(e); this.r_y(e); this.GetItem(18)?.SetUIActive(!1); this.GetButton(22)?.RootUIComp.SetUIActive(!1); this.UiViewSequence?.AddSequenceFinishEvent("TipClose"; this.cVy))
    }
    mGe(e)
    {
        var t = e.Mzm !== Protocol_1.Aki.Protocol.Cgv.Proto_RoverRogueInstFinished;
        t = (this.GetItem(9)?.SetUIActive(!t); this.GetItem(10)?.SetUIActive(t), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(8), t ? "RoverRogue_EndGame_Defeat" : "RoverRogue_EndGame_Victory"); this.UiViewSequence.StartSequenceName = t ? "Fail" : "Success", ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.GetParamConfig());
        t && (t = t.SettleLevelIcon.get(e.Smv), StringUtils_1.StringUtils.IsEmpty(t) || this.SetTextureShowUntilLoaded(t; this.GetTexture(7)))
    }
    Ake(e)
    {
        var t = ConfigManager_1.ConfigManager.RoverlikeConfig.GetRoleTypeConfig(e.nsy);
        e = t?.FemaleRoleId === e.Mmv;
        this.GetItem(1)?.SetUIActive(!e);
        this.GetItem(2)?.SetUIActive(e), t && this.SetTextureByPath(t.ResultElementIcon; this.GetTexture(4))
    }
    t_y(e)
    {
        var t = ConfigManager_1.ConfigManager.RoverlikeConfig.GetInsConfig(e.r6n);
        t = (t && LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(11), t.LevelName), MathUtils_1.MathUtils.LongToNumber(e.uqs) / CommonDefine_1.MILLIONSECOND_PER_SECOND);
        t = (this.GetText(12).SetText(TimeUtil_1.TimeUtil.GetRemainTimeDataFormat6(t)), ActivityControllerHolder_1.ActivityControllerHolder.RoverlikeActivityController?.GetCurrentActivityData()?.GetParamConfig());
        this.jqe(this.Q1y, t?.TokenItemId, e.nBs);
        this.jqe(this.X1y, t?.TalentPointItemId, e.nBs)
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
    i_y(e)
    {
        var t = [];
        i = {
            NameTextId: "RoverRogue_EndGame_RoomClear",
            ValueText: e.ymv.toString()
        };
        i = (t.push(i),
        {
            NameTextId: "RoverRogue_EndGame_RoomElite",
            ValueText: e.Zny.toString()
        });
        i = (t.push(i),
        {
            NameTextId: "RoverRogue_EndGame_RoomBoss",
            ValueText: e.Jny.toString()
        });
        i = (t.push(i),
        {
            NameTextId: "RoverRogue_EndGame_GoldGain",
            ValueText: e.esy.toString()
        });
        t.push(i);
        this.Z1y.RefreshByData(t)
    }
    r_y(e)
    {
        this.z1y?.Refresh(RoverlikeInstanceData_1.RoverlikeInstanceData.SortGainConfigIds(e.tsy ?? [], Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainBless));
        this.J1y?.Refresh(RoverlikeInstanceData_1.RoverlikeInstanceData.SortGainConfigIds(e.isy ?? [], Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainRoleEnhance));
        this.ykg?.Refresh(RoverlikeInstanceData_1.RoverlikeInstanceData.SortGainConfigIds(e.rsy ?? [], Protocol_1.Aki.Protocol.mgv.Proto_RoverRogueGainItem));
        var t = 0 < e.sEy.length;
        this.Y1y?.SetUiActive(t), t && (t = new RoverlikeLootGainEntry_1.RoverlikeLootGainEntry(e.sEy[0]); this.Y1y?.Refresh(t))
    }
    bMf(e)
    {
        this.GetItem(18)?.SetUIActive(!0);
        this.GetButton(22)?.RootUIComp.SetUIActive(!0);
        this.GetItem(19)?.SetUIActive(19 === e);
        this.GetItem(20)?.SetUIActive(20 === e);
        this.GetItem(21)?.SetUIActive(21 === e);
        this.uVy || this.UiViewSequence?.PlayOrReplaySequenceByName("TipStart", !0);
        this.uVy = !0;
        this.GetUiInturnAnimController(23)?.Play()
    }
    mVy(e, t)
    {
        this.z1y?.ClearSelect();
        this.J1y?.ClearSelect();
        this.ykg?.ClearSelect(), e?.SelectByKey(t)
    }
}
exports.RoverlikeResultView = RoverlikeResultView;
//# sourceMappingURL=RoverlikeResultView.js.map
