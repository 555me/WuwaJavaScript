"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RoguelikeSettleRecordItem = exports.RoguelikeSettleView = void 0;
const UE = require("ue"),
    AudioSystem_1 = require("../../../../Core/Audio/AudioSystem"),
    CustomPromise_1 = require("../../../../Core/Common/CustomPromise"),
    Protocol_1 = require("../../../../Core/Define/Net/Protocol"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    InstanceDungeonEntranceController_1 = require("../../InstanceDungeon/InstanceDungeonEntranceController"),
    ScrollingNumberTool_1 = require("../../SurvivorsRogue/ScrollingNumberTool"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    RogueArchiveInfoData_1 = require("../Define/RogueArchiveInfoData");
class RoguelikeSettleView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.RecordItemList = [], this.SkillPointRewardItem = void 0, this
            .OutSideRewardItem = void 0, this._C0 = void 0, this.K70 = !0, this.uC0 = () => {
                var e = this.OpenParam;
                e.z_0 === Protocol_1.Aki.Protocol.z_0.Proto_CanSave && this.cC0(e.J_0)
            }, this.nf0 = () => {
                this.OpenParam.z_0 = Protocol_1.Aki.Protocol.z_0.Proto_Saved, this._C0?.SetLocalTextNew(
                    "Rogue_NormalResult_Saved"), this._C0?.SetEnableClick(!1)
            }, this.plo = () => {
                const e = this.OpenParam;
                var t = e.z_0;
                const i = () => {
                    ModelManager_1.ModelManager.RoguelikeModel?.CheckInRoguelike() ?
                        InstanceDungeonEntranceController_1.InstanceDungeonEntranceController
                        .LeaveInstanceDungeon()
                        .finally(() => {
                            UiManager_1.UiManager.IsViewShow(this.Info.Name) && this.CloseMe()
                        }) : this.CloseMe()
                };
                var s = () => {
                    this.cC0(e.J_0)
                };
                t === Protocol_1.Aki.Protocol.z_0.Proto_CanSave ? ((t = new ConfirmBoxDefine_1
                        .ConfirmBoxDataNew(516))
                    .FunctionMap.set(1, () => {
                        ControllerHolder_1.ControllerHolder.RoguelikeController
                            .RoguelikeAchieveGiveUpRequest(i)
                    }), t.FunctionMap.set(2, s), t.IsEscViewTriggerCallBack = !1, ControllerHolder_1
                    .ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(t)) : i()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UITexture],
            [2, UE.UIText],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UITexture],
            [6, UE.UIText],
            [7, UE.UIText],
            [8, UE.UIText],
            [9, UE.UIText],
            [10, UE.UIText],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UIText],
            [14, UE.UIText],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIButtonComponent],
            [18, UE.UIItem],
            [19, UE.UITexture],
            [20, UE.UIText],
            [21, UE.UIText],
            [22, UE.UIText],
            [23, UE.UIItem]
        ], this.BtnBindInfo = [
            [17, this.plo]
        ]
    }
    async OnBeforeStartAsync() {
        this.SkillPointRewardItem = new RoguelikeSettleCurrencyItem, await this.SkillPointRewardItem
            .CreateThenShowByActorAsync(this.GetItem(18)
                .GetOwner()), this.OutSideRewardItem = new RoguelikeSettleCurrencyItem, await this
            .OutSideRewardItem.CreateThenShowByActorAsync(this.GetItem(16)
                .GetOwner()), this._C0 = new ButtonItem_1.ButtonItem(this.GetItem(23)), this._C0.SetFunction(
                this.uC0)
    }
    OnAfterShow() {
        this.K70 && (this.K70 = !1, this.SkillPointRewardItem.StartAnim(), this.OutSideRewardItem.StartAnim())
    }
    OnStart() {
        this.pie(), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RoguelikeArchiveSaved, this.nf0)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RoguelikeArchiveSaved, this.nf0), this
            .RecordItemList.forEach(e => {
                e.Destroy()
            }), this.RecordItemList = []
    }
    pie() {
        var e = this.OpenParam,
            t = ModelManager_1.ModelManager.RoguelikeModel.GetRoguelikeRoleData(e.H2s.v9n),
            i = t.GetRoleConfig(),
            s = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRoguePhantomConfig(e.j2s.v9n),
            o = TimeUtil_1.TimeUtil.GetTimeString(e.uqs);
        if (this.GetText(21)
            .SetText(o), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), i.Name), i) {
            let e = i.FormationRoleCard;
            o = t.GetRoleSkinId(); - 1 !== o && (i = ConfigManager_1.ConfigManager.SkinConfig.GetRoleSkinConfig(
                o), e = i.FormationRoleCard), this.SetTextureByPath(e, this.GetTexture(1))
        }
        s ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(4), s.PokemonName), this.SetTextureByPath(s
            .PokemonSettleIcon, this.GetTexture(3))) : (this.GetText(4)
            .SetUIActive(!1), this.GetTexture(3)
            .SetUIActive(!1));
        var t = ConfigManager_1.ConfigManager.InstanceDungeonConfig.GetConfig(e.r6n),
            o = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(7), t.MapName), LguiUtil_1.LguiUtil
                .SetLocalTextNew(this.GetText(8), 0 < t.difficultydescLength() ? t.DifficultyDesc[0] : ""),
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(10), "RoguelikeSettlePlayerName",
                    ModelManager_1.ModelManager.FunctionModel.GetPlayerName()), TimeUtil_1.TimeUtil
                .DateFormatString(e.aqs)),
            i = (this.GetText(9)
                .SetText(o), Math.floor(e.iqs / e.rqs * 100)),
            s = (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(13), "RoguelikeSettleProgress", i),
                ModelManager_1.ModelManager.RoguelikeModel.GetParamConfigBySeasonId()),
            t = this.GetItem(0),
            o = this.GetTexture(19),
            i = (i >= s.RoguelikeSettleS ? (t.SetUIActive(!0), this.SetTextureByPath(s.RoguelikeSettleBgS, o)) :
                (i >= s.RoguelikeSettleA || s.RoguelikeSettleB, t.SetUIActive(!1), this.SetTextureByPath(s
                    .RoguelikeSettleBgNormal, o)), this.GetTexture(5)),
            t = e.OxC,
            s = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueHotEntryGroupConfig(t),
            t = (s && (this.SetTextureByPath(s.SettleIcon, i), this.GetText(6)
                .SetColor(UE.Color.FromHex(s.SettleTextColor)), this.GetText(22)
                .SetColor(UE.Color.FromHex(s.SettleTextColor)), this.GetText(14)
                .SetText((s.Rate / 100)
                    .toString() + "%"), 1 === (o = s.SettleAudioState) ? AudioSystem_1.AudioSystem.SetState(
                    "ui_rogue_settle", "settle_s") : 2 === o ? AudioSystem_1.AudioSystem.SetState(
                    "ui_rogue_settle", "settle_a") : 3 === o ? AudioSystem_1.AudioSystem.SetState(
                    "ui_rogue_settle", "settle_b") : 4 === o && AudioSystem_1.AudioSystem.SetState(
                    "ui_rogue_settle", "settle_c")), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(22),
                "RogueEnd_Progress", e.iqs, e.rqs), LguiUtil_1.LguiUtil.CopyItem(this.GetItem(12), this
                .GetItem(11))),
            i = LguiUtil_1.LguiUtil.CopyItem(this.GetItem(12), this.GetItem(11)),
            s = Object.keys(e.nBs);
        let r = 0,
            n = 0,
            h = 0;
        var l = ModelManager_1.ModelManager.RoguelikeModel.GetParamConfigBySeasonId();
        for (const a of s) Number(a) === l.SkillPoint ? r = e.nBs[a] : Number(a) === l.TokenItem ? n = e.nBs[
            a] : Number(a) === l.InsideCurrency && (h = e.nBs[a]);
        o = new RoguelikeSettleRecordItem(0, e.hqs), o.CreateThenShowByActorAsync(this.GetItem(12)
                .GetOwner()), s = new RoguelikeSettleRecordItem(1, e.lqs), s.CreateThenShowByActorAsync(t
                .GetOwner()), t = new RoguelikeSettleRecordItem(2, h), t.CreateThenShowByActorAsync(i
            .GetOwner()), this.RecordItemList = [o, s, t], this.SkillPointRewardItem.Refresh(l.SkillPoint, r, e
                .cqs), this.OutSideRewardItem.Refresh(l.TokenItem, n, e.cqs), i = e.z_0, o = i !== Protocol_1
            .Aki.Protocol.z_0.Proto_CantSave;
        this._C0?.SetUiActive(o), o && (i === Protocol_1.Aki.Protocol.z_0.Proto_Saved ? (this._C0
            ?.SetLocalTextNew("Rogue_NormalResult_Saved"), this._C0?.SetEnableClick(!1)) : (this._C0
            ?.SetLocalTextNew("Rogue_NormalResult_CanSave"), this._C0?.SetEnableClick(!0)))
    }
    cC0(t) {
        new UiAsyncTask_1.UiAsyncTask("RoguelikeSettleView.OpenRoguelikeAchieveView", async () => {
                var e = new RogueArchiveInfoData_1.RogueArchiveInfoData,
                    e = (t && e.Update(t), {
                        Mode: 0,
                        TempRecordInfo: e
                    });
                await ControllerHolder_1.ControllerHolder.RoguelikeController.OpenRoguelikeAchieveView(
                    e)
            })
            .Run()
    }
}
exports.RoguelikeSettleView = RoguelikeSettleView;
class RoguelikeSettleCurrencyItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.CurrencyId = 0, this.InitCount = 0, this.Count = 0, this.rHd = void 0, this
            .SPe = void 0
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIText],
            [2, UE.UIText],
            [3, UE.UIItem],
            [5, UE.UIText],
            [4, UE.UITexture],
            [6, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        this.rHd = new ScrollingNumberTool_1.ScrollingNumberTool, await this.rHd.InitCurve(), this.SPe =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.GetText(6)), this.GetItem(3)
            .SetUIActive(!1)
    }
    OnBeforeDestroy() {
        this.rHd && (this.rHd.Clear(), this.rHd = void 0)
    }
    Refresh(e, t, i) {
        this.CurrencyId = e, this.Count = t;
        e = ConfigManager_1.ConfigManager.RoguelikeConfig.GetRogueCurrencyConfig(this.CurrencyId);
        this.SetTextureByPath(e.Icon, this.GetTexture(0)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(1),
                e.Title), this.InitCount = Math.round(t / (i / 1e4)), this.GetText(2)
            .SetText(this.InitCount.toString()), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6),
                "Rogue_Result_Bonus", i / 100), this.RootItem?.SetUIActive(0 < t)
    }
    async StartAnim() {
        0 !== this.Count && (this.GetText(6)
            ?.SetUIActive(!0), await this.SPe?.PlaySequenceAsync("Start", new CustomPromise_1
            .CustomPromise), await this.SPe?.PlaySequenceAsync("Close", new CustomPromise_1.CustomPromise),
            this.GetText(6)
            ?.SetUIActive(!1), this.rHd?.Init(this.InitCount, this.Count, e => {
                this.GetText(2)
                    .SetText(Math.round(e)
                        .toString()), e === this.Count && this.GetText(6)
                    .SetUIActive(!1)
            }), this.rHd?.StartScrolling())
    }
}
class RoguelikeSettleRecordItem extends UiPanelBase_1.UiPanelBase {
    constructor(e, t) {
        super(), this.ItemType = void 0, this.Count = 0, this.ItemType = e, this.Count = t
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText]
        ]
    }
    OnStart() {
        switch (this.GetText(1)
            .SetText(this.Count.toString()), this.ItemType) {
            case 0:
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "RoguelikeSettleKill");
                break;
            case 1:
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "RoguelikeSettleToken");
                break;
            case 2:
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), "RoguelikeSettleMoney")
        }
    }
}
exports.RoguelikeSettleRecordItem = RoguelikeSettleRecordItem;
//# sourceMappingURL=RoguelikeSettleView.js.map
