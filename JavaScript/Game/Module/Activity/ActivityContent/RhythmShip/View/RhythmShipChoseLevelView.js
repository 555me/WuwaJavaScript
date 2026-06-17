"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RhythmShipChoseLevelView = void 0;
const UE = require("ue"),
    Protocol_1 = require("../../../../../../Core/Define/Net/Protocol"),
    ResourceSystem_1 = require("../../../../../../Core/Resource/ResourceSystem"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../../Common/Event/EventSystem"),
    TimeUtil_1 = require("../../../../../Common/TimeUtil"),
    ConfigManager_1 = require("../../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../../Manager/ModelManager"),
    RedDotController_1 = require("../../../../../RedDot/RedDotController"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    UiTickViewBase_1 = require("../../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../../Util/LguiUtil"),
    RhythmShipController_1 = require("../RhythmShipController"),
    RhythmShipLevelDetailPanel_1 = require("./RhythmShipLevelDetailPanel"),
    LINKAGE_PLANET_ID = 5,
    LINKAGE_BTN_CD = 1,
    rhythmShipLevelItemShow = {
        [1]: [4],
        3: [1, 2, 5],
        4: [1, 2, 4, 5],
        5: [1, 2, 3, 4, 5]
    },
    rhythmShipLevelItemSequenceName = {
        [1]: ["", "", "", "Big", ""],
        3: ["Big", "Big", "", "", "Big"],
        4: ["Small", "Big", "", "Big", "Small"],
        5: ["Small", "Small", "Small", "Small", "Small"]
    },
    REFRESH_TIME = 500;
class RhythmShipChoseLevelView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.BO_ = 1, this.btC = [], this.rfc = [], this.LtC = 0, this
            .wtC = 0, this.l8e = void 0, this._8e = void 0, this.cgC = void 0, this.AGC = void 0, this.PtC =
            new Map, this.exC = void 0, this.DtC = void 0, this.dgC = void 0, this.u3e = 0, this.DGC = !0, this
            .UtC = t => {
                UiManager_1.UiManager.OpenView("RhythmShipSetView")
            }, this.wwe = () => {
                this.LtC--, this.fgC(), this.Og()
            }, this.Pwe = () => {
                this.LtC++, this.fgC(), this.Og()
            }, this.txC = () => {
                var t = this.rfc.indexOf(this.wtC),
                    t = this.rfc[t - 1];
                this.ixC(t)
            }, this.rxC = () => {
                var t = this.rfc.indexOf(this.wtC),
                    t = this.rfc[t + 1];
                this.ixC(t)
            }, this.qy1 = () => {
                UiManager_1.UiManager.OpenView("RhythmShipTaskView")
            }, this.xtC = () => {
                UiManager_1.UiManager.OpenView("RhythmShipLimitTaskView")
            }, this.Qhu = 0, this.BtC = () => {
                TimeUtil_1.TimeUtil.GetServerTime() < this.Qhu || (this.Qhu = TimeUtil_1.TimeUtil
                    .GetServerTime() + LINKAGE_BTN_CD, this.DGC = !1, 3 !== this.BO_ ? this.BO_ = 3 : this
                    .BO_ = 1, this.btC = ConfigManager_1.ConfigManager.RhythmShipConfig
                    .GetRhythmShipPlanetIdListByType(this.BO_, ModelManager_1.ModelManager.RhythmShipModel
                        .ActivityId), this.LtC = 0, this.Og(), this.ggC(), this.NtC())
            }, this.ktC = () => {
                var t = {
                    OpenShowType: this.BO_
                };
                UiManager_1.UiManager.OpenView("RhythmShipQuickSelectLevelView", t)
            }, this.xQa = (t, i) => {
                this.UGC(t) && (this.DtC?.RefreshPanelByLevelId(t, i), this.DtC?.SetUiActive(!0), this.cgC
                    ?.PlayLevelSequenceByName("TipStart"), this.GetButton(15)
                    .RootUIComp.SetUIActive(!1), this.wtC = t, this.GetItem(18)
                    .SetUIActive(!1), this.GetItem(25)
                    .SetUIActive(!0), this.qtC())
            }, this.oxC = !1, this.OtC = (t, i, e) => {
                this.BO_ = t, this.Og(i), this.ggC(), ModelManager_1.ModelManager.RhythmShipModel
                    .GetLevelIsUnlock(e) ? (this.xQa(e), this.oxC = !0) : ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId(ModelManager_1.ModelManager.RhythmShipModel
                        .GetLevelLockTips(e) ?? "RhythmShipLevelLockTips")
            }, this.GtC = () => {
                this.DtC?.SetUiActive(!1), this.Kep(), this.cgC?.PlayLevelSequenceByName("TipClose"), this
                    .GetButton(15)
                    .RootUIComp.SetUIActive(1 === this.BO_), this.wtC = 0, this.GetItem(18)
                    .SetUIActive(!0), this.GetItem(25)
                    .SetUIActive(!1)
            }, this.FtC = (t, i, e) => {
                this.NtC()
            }, this.Tct = (t, i) => {
                var e = rhythmShipLevelItemSequenceName[this.rfc.length],
                    i = i.charAt(i.length - 1),
                    i = Number(i),
                    e = e[i - 1];
                StringUtils_1.StringUtils.IsEmpty(e) || this.PtC.get(i)
                    ?.LevelSequencePlayerPlay(e)
            }, this.AwC = t => {
                "Sle" === t && this.ggC()
            }, this.xGC = t => {
                "Out" === t && this.GetItem(34)
                    .SetUIActive(!1)
            }, this.Jvt = () => {
                this.oxC ? (this.GtC(), this.ktC(), this.oxC = !1) : 0 === this.wtC ? 3 === this.BO_ ? this
                .BtC() : (this.CloseMe(), ModelManager_1.ModelManager.RhythmShipModel
                    .GetIsInRhythmShipLevel() && ControllerHolder_1.ControllerHolder
                    .InstanceDungeonEntranceController.LeaveInstanceDungeon()) : this.GtC()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIButtonComponent],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UIButtonComponent],
            [6, UE.UIDraggableComponent],
            [7, UE.UIItem],
            [11, UE.UIButtonComponent],
            [8, UE.UIButtonComponent],
            [13, UE.UIItem],
            [15, UE.UIButtonComponent],
            [17, UE.UIItem],
            [18, UE.UIItem],
            [19, UE.UIItem],
            [20, UE.UIItem],
            [21, UE.UIItem],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [16, UE.UIItem],
            [24, UE.UIItem],
            [25, UE.UIItem],
            [26, UE.UIItem],
            [27, UE.UIItem],
            [28, UE.UIItem],
            [29, UE.UIItem],
            [10, UE.UIText],
            [9, UE.UIText],
            [12, UE.UIText],
            [31, UE.UIItem],
            [30, UE.UIItem],
            [32, UE.UIItem],
            [33, UE.UIItem],
            [14, UE.UIItem],
            [34, UE.UIItem],
            [35, UE.UIItem],
            [36, UE.UINiagara],
            [37, UE.UITexture],
            [38, UE.UIItem],
            [39, UE.UIItem],
            [40, UE.UIButtonComponent],
            [41, UE.UIButtonComponent],
            [42, UE.UIItem]
        ], this.BtnBindInfo = [
            [1, this.UtC],
            [4, this.wwe],
            [5, this.Pwe],
            [11, this.qy1],
            [8, this.xtC],
            [15, this.ktC],
            [40, this.txC],
            [41, this.rxC]
        ]
    }
    async OnBeforeStartAsync() {
        var t = this.GetItem(0),
            t = (this.lqe = new PopupCaptionItem_1.PopupCaptionItem, await this.lqe?.CreateThenShowByActorAsync(
                t.GetOwner()), this.lqe?.SetCloseCallBack(this.Jvt), []),
            i = new RhythmShipChoseLevelItem,
            e = (t.push(i.CreateByActorAsync(this.GetItem(19)
                .GetOwner())), new RhythmShipChoseLevelItem),
            h = (t.push(e.CreateByActorAsync(this.GetItem(20)
                .GetOwner())), new RhythmShipChoseLevelItem),
            s = (t.push(h.CreateByActorAsync(this.GetItem(21)
                .GetOwner())), new RhythmShipChoseLevelItem),
            r = (t.push(s.CreateByActorAsync(this.GetItem(22)
                .GetOwner())), new RhythmShipChoseLevelItem),
            a = (t.push(r.CreateByActorAsync(this.GetItem(23)
                .GetOwner())), this.PtC.set(1, i), this.PtC.set(2, e), this.PtC.set(3, h), this.PtC.set(4,
                s), this.PtC.set(5, r), new RhythmShipChoseLevelItem);
        t.push(a.CreateByActorAsync(this.GetItem(28)
                .GetOwner())), this.exC = a, this.DtC = new RhythmShipLevelDetailPanel_1
            .RhythmShipLevelDetailPanel, t.push(this.DtC?.CreateByActorAsync(this.GetItem(16)
                .GetOwner())), this.dgC = new RhythmShipLinkageBtnItem, t.push(this.dgC
                ?.CreateThenShowByActorAsync(this.GetItem(13)
                    .GetOwner())), t.push(RhythmShipController_1.RhythmShipController
            .RhythmMainLineInfoRequest()), await Promise.all(t), i.GetRootActor()
            .OnSequencePlayEvent.Bind(this.Tct), e.GetRootActor()
            .OnSequencePlayEvent.Bind(this.Tct), h.GetRootActor()
            .OnSequencePlayEvent.Bind(this.Tct), s.GetRootActor()
            .OnSequencePlayEvent.Bind(this.Tct), r.GetRootActor()
            .OnSequencePlayEvent.Bind(this.Tct), i.OnClickToggleCallBack = this.xQa, e.OnClickToggleCallBack =
            this.xQa, h.OnClickToggleCallBack = this.xQa, s.OnClickToggleCallBack = this.xQa, r
            .OnClickToggleCallBack = this.xQa, this.dgC.OnClickLinkageBtnCallBack = this.BtC, this.l8e =
            new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this._8e = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem), this.cgC = new LevelSequencePlayer_1.LevelSequencePlayer(this
                .RootItem), this.AGC = new LevelSequencePlayer_1.LevelSequencePlayer(this.GetItem(34)), this.AGC
            ?.BindSequenceCloseEvent(this.xGC), this._8e?.BindSequenceCloseEvent(this.AwC)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmShipJumpLevel, this.OtC), EventSystem_1
            .EventSystem.Add(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.FtC)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipJumpLevel, this.OtC),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.FtC)
    }
    OnStart() {
        this.Kep();
        var t = this.OpenParam;
        this.BO_ = t.OpenShowType, 2 === this.BO_ && (this.GetItem(38)
                .SetUIActive(!1), this.GetItem(13)
                .SetUIActive(!1), this.GetButton(15)
                .RootUIComp.SetUIActive(!1), this.GetItem(42)
                .SetUIActive(!1), this.dgC.GetRootItem()
                .SetUIActive(!1)), this.btC = ConfigManager_1.ConfigManager.RhythmShipConfig
            .GetRhythmShipPlanetIdListByType(this.BO_, ModelManager_1.ModelManager.RhythmShipModel.ActivityId),
            this.DtC?.SetUiActive(!1), this.Og(t.PlanetId), this.ggC(), this.sSt(), this.NtC()
    }
    OnBeforeDestroy() {
        this.Qep()
    }
    OnBeforeShow() {
        this.GetText(12)
            .SetText(ModelManager_1.ModelManager.RhythmShipModel.GetTaskProgressString(Protocol_1.Aki.Protocol
                ._eC.Proto_Resident)), this.GetText(9)
            .SetText(ModelManager_1.ModelManager.RhythmShipModel.GetTaskProgressString(Protocol_1.Aki.Protocol
                ._eC.zx0)), RedDotController_1.RedDotController.BindRedDot("RhythmShipTask", this.GetItem(31)),
            RedDotController_1.RedDotController.BindRedDot("RhythmShipTimeLimitTask", this.GetItem(30));
        for (var [, t] of this.PtC) t.SetToggleSelect(!1)
    }
    Kep() {
        RhythmShipController_1.RhythmShipController.PlayLoopAudioEvent("play_ui_jiezoufeichuan_interface")
    }
    Qep() {
        RhythmShipController_1.RhythmShipController.StopLoopAudioEvent()
    }
    OnAfterPlayStartSequence() {
        var t = this.OpenParam;
        t.LevelId && t.SubLevelId && this.xQa(t.LevelId, t.SubLevelId)
    }
    OnBeforeHide() {
        RedDotController_1.RedDotController.UnBindGivenUi("RhythmShipTask", this.GetItem(31)),
            RedDotController_1.RedDotController.UnBindGivenUi("RhythmShipTimeLimitTask", this.GetItem(30))
    }
    OnTick(t) {
        this.u3e > REFRESH_TIME && (this.sSt(), this.u3e = 0), this.u3e += t
    }
    sSt() {
        var t, i = ModelManager_1.ModelManager.RhythmShipModel.ActivityData;
        i && (t = i.CheckIfInLimitTime(), this.GetItem(39)
            .SetUIActive(t), t = ModelManager_1.ModelManager.ActivityModel.GetRemainTimeText(i
                .EndRewardTime, "{0}"), this.GetText(10)
            .SetText(t ?? ""))
    }
    J1l() {
        var i = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelIdListByPlanet(this.btC[this
            .LtC]);
        if (this.rfc = i ?? [], i) {
            var t = i.length,
                e = rhythmShipLevelItemShow[t];
            if (e) {
                for (let t = 0; t < i.length; t++) {
                    var h = e[t];
                    this.PtC.get(h)
                        ?.RefreshItem(i[t], !1)
                }
                for (var [s, r] of this.PtC) r?.GetRootItem()
                    .GetParentAsUIItem()
                    ?.SetUIActive(e.includes(s))
            }
        }
    }
    fgC() {
        var t = this.btC[this.LtC],
            t = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetById(t);
        t && (t = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipBgById(t.BgId)) && (this.GetItem(
                35)
            .SetUIActive(!0), this.GetItem(35)
            .SetColor(UE.Color.FromHex(t.BgItemColor)), this._8e?.StopCurrentSequence(), this._8e
            ?.PlayLevelSequenceByName("Sle"), StringUtils_1.StringUtils.IsEmpty(t.BgMaskItemColor) ? this
            .GetItem(34)
            .IsUIActiveSelf() && this.AGC?.PlayLevelSequenceByName("Out") : (this.GetItem(34)
                .SetUIActive(!0), this.GetItem(34)
                .SetColor(UE.Color.FromHex(t.BgMaskItemColor)), this.AGC?.PlayLevelSequenceByName("In")))
    }
    Og(t) {
        t && (this.LtC = this.btC.indexOf(t));
        var i, t = this.btC[this.LtC],
            e = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetById(t);
        e && ((i = ModelManager_1.ModelManager.RhythmShipModel.ActivityData) && !i?.RedDotInfo?.teC.includes(
            t) && RhythmShipController_1.RhythmShipController.RhythmSetRedDotRequest([t], void 0, void 0),
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), e.Name), i = 3 === this.BO_, this.GetItem(
                24)
            .SetUIActive(i), this.dgC.RefreshItem(!i), this.GetButton(15)
            .RootUIComp.SetUIActive(1 === this.BO_), this.GetItem(2)
            .SetUIActive(3 !== this.BO_), this.GetText(3)
            .SetUIActive(!i), this.J1l(), this.VtC(), t = ConfigManager_1.ConfigManager.RhythmShipConfig
            .GetRhythmShipBgById(e.BgId)) && !this.DGC && (this.l8e?.PlayLevelSequenceByName(t
            .StartLevelSequence), this.DGC = !0)
    }
    ggC() {
        var t = this.btC[this.LtC],
            t = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetById(t);
        t && (t = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipBgById(t.BgId)) && (this.GetItem(
                17)
            .SetColor(UE.Color.FromHex(t.BgItemColor)), this.GetItem(35)
            .SetUIActive(!1), StringUtils_1.StringUtils.IsEmpty(t.BgMaskItemColor) ? this.GetItem(34)
            .SetUIActive(!1) : (this.GetItem(34)
                .SetUIActive(!0), this.GetItem(34)
                .SetColor(UE.Color.FromHex(t.BgMaskItemColor))), ResourceSystem_1.ResourceSystem.LoadAsync(t
                .GlowItemMaterial, UE.MaterialInterface, t => {
                    this.GetTexture(37)
                        .SetCustomUIMaterial(t)
                }, 102, this.MemoryTag), this.SetTextureByPath(t.GlowItemTexture, this.GetTexture(37)), t =
            UE.Color.FromHex(t.NiaSphereParWhiteColor), this.GetUiNiagara(36)
            .ColorParameter.Get("Color_01")
            .Constant = UE.LinearColor.FromSRGBColor(t))
    }
    VtC() {
        var t = this.LtC < this.btC.length - 1,
            i = 0 < this.LtC;
        this.GetButton(5)
            .RootUIComp.SetUIActive(t), this.GetButton(4)
            .RootUIComp.SetUIActive(i), i && (i = ModelManager_1.ModelManager.RhythmShipModel
                .GetPlanetRedDotActive(this.btC[this.LtC - 1]), this.GetItem(32)
                .SetUIActive(i)), t && (i = ModelManager_1.ModelManager.RhythmShipModel.GetPlanetRedDotActive(
                    this.btC[this.LtC + 1]), this.GetItem(33)
                .SetUIActive(i))
    }
    ixC(t) {
        this.DtC?.RefreshPanelByLevelId(t), this.DtC?.SetUiActive(!0), this.wtC = t, this.qtC(), this.nxC()
    }
    UGC(t) {
        return !!ModelManager_1.ModelManager.RhythmShipModel.GetLevelPreQuestFinish(t) || (ModelManager_1
            .ModelManager.RhythmShipModel.GetIsInRhythmShipLevel() ? (ModelManager_1.ModelManager
                .RhythmShipModel.TrackLevelPreQuest(t), ControllerHolder_1.ControllerHolder
                .InstanceDungeonEntranceController.LeaveInstanceDungeon()) : (t = ModelManager_1
                .ModelManager.RhythmShipModel.GetLevelUnFinishPreQuestId(t), UiManager_1.UiManager.OpenView(
                    "QuestView", t)), !1)
    }
    qtC() {
        this.exC?.SetToggleSelect(!0), this.exC?.RefreshItem(this.wtC, !0);
        for (var [, t] of this.PtC) t.SetToggleSelect(!1);
        this.nxC()
    }
    NtC() {
        if (1 === this.BO_) this.GetItem(14)
            .SetUIActive(ModelManager_1.ModelManager.RhythmShipModel.GetPlanetRedDotActive(LINKAGE_PLANET_ID));
        else if (3 === this.BO_) {
            let t = !1;
            for (const i of ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipPlanetIdListByType(1,
                    ModelManager_1.ModelManager.RhythmShipModel.ActivityId))
                if (ModelManager_1.ModelManager.RhythmShipModel.GetPlanetRedDotActive(i)) {
                    t = !0;
                    break
                } this.GetItem(14)
                .SetUIActive(t)
        }
    }
    nxC() {
        var t, i;
        this.wtC ? (i = (t = this.rfc.indexOf(this.wtC)) - 1, this.GetButton(40)
            ?.RootUIComp.SetUIActive(0 <= i && ModelManager_1.ModelManager.RhythmShipModel.GetLevelIsUnlock(
                this.rfc[i])), i = t + 1, this.GetButton(41)
            ?.RootUIComp.SetUIActive(i < this.rfc.length && ModelManager_1.ModelManager.RhythmShipModel
                .GetLevelIsUnlock(this.rfc[i]))) : (this.GetButton(40)
            ?.RootUIComp.SetUIActive(!1), this.GetButton(41)
            ?.RootUIComp.SetUIActive(!1))
    }
}
exports.RhythmShipChoseLevelView = RhythmShipChoseLevelView;
class RhythmShipChoseLevelItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.yq = 0, this.Rjt = !1, this.HtC = !1, this.tqt = [], this
            .OnClickToggleCallBack = void 0, this.SPe = void 0, this.ybC = () => {
                var t = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(this.yq);
                t && (ModelManager_1.ModelManager.RhythmShipModel.GetPlanetLevelUnlock(t.Planet) ?
                    ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        ModelManager_1.ModelManager.RhythmShipModel.GetLevelLockTips(this.yq) ??
                        "RhythmShipLevelLockTips") : ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByText(ModelManager_1.ModelManager.RhythmShipModel
                        .GetPlanetOpenLeftTimeString(t.Planet) ?? ""))
            }, this.kqe = () => {
                this.OnClickToggleCallBack?.(this.yq)
            }, this.FtC = (t, i, e) => {
                if (i && this.HtC) {
                    var h = ModelManager_1.ModelManager.RhythmShipModel.LevelSubLevelInfoMap.get(this.yq);
                    for (const s of i)
                        if (h?.includes(s)) {
                            this.jtC();
                            break
                        }
                }
            }, this.bIC = t => {
                "Big" === t || "Small" === t ? this.Rjt || ModelManager_1.ModelManager.RhythmShipModel
                    .GetLocalHavePlayAniByLevelId(this.yq) || (this.GetItem(9)
                        .SetUIActive(!0), this.SPe?.PlayLevelSequenceByName("Unlock"), ModelManager_1
                        .ModelManager.RhythmShipModel.SetLocalHavePlayAniLevelId(this.yq)) : this.GetItem(9)
                    .SetUIActive(this.Rjt)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UITexture],
            [2, UE.UITexture],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.kqe]
        ]
    }
    OnStart() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.FtC)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRhythmShipRedDotRefresh, this.FtC)
    }
    async OnBeforeStartAsync() {
        var t = [],
            i = new RhythmShipChoseStarItem,
            e = (t.push(i.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner())), new RhythmShipChoseStarItem),
            h = (t.push(e.CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner())), new RhythmShipChoseStarItem);
        t.push(h.CreateThenShowByActorAsync(this.GetItem(6)
                .GetOwner())), this.tqt.push(i), this.tqt.push(e), this.tqt.push(h), await Promise.all(t), this
            .SPe = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.SPe
            .BindSequenceCloseEvent(this.bIC), this.GetExtendToggle(0)
            .OnUndeterminedClicked.Add(this.ybC)
    }
    RefreshItem(t, i) {
        if (this.yq = t, this.yq) {
            this.SetUiActive(!0);
            t = ConfigManager_1.ConfigManager.RhythmShipConfig.GetRhythmShipLevelById(this.yq);
            if (t) {
                LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(3), t.Name), this.SetTextureByPath(t
                    .IconTexture, this.GetTexture(1));
                var e = ModelManager_1.ModelManager.RhythmShipModel.GetSubLevelInfoMapByLevelId(this.yq),
                    h = ModelManager_1.ModelManager.RhythmShipModel.LevelSubLevelInfoMap.get(this.yq) ?? [];
                for (let t = 0; t < this.tqt.length; t++) {
                    var s = this.tqt[t],
                        r = t < h.length;
                    s.SetUiActive(r), r && (r = e?.get(h[t])
                        ?.uxf ?? !1, s.SetLightItemActive(r))
                }
                this.Rjt = !ModelManager_1.ModelManager.RhythmShipModel.GetLevelIsUnlock(this.yq), this
                    .GetExtendToggle(0)
                    .SetToggleState(this.Rjt ? 2 : 0, !1), this.GetItem(9)
                    .SetUIActive(this.Rjt), this.jtC();
                var a = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath("T_RhythmShipLevelNum0" +
                        t.SortNumber),
                    a = (this.SetTextureByPath(a, this.GetTexture(2)), ConfigManager_1.ConfigManager
                        .RhythmShipConfig.GetRhythmShipPlanetById(t.Planet)
                        ?.LevelType ?? 1);
                this.GetItem(7)
                    .SetUIActive(1 === a), this.GetItem(8)
                    .SetUIActive(2 === a), i && this.SPe?.PlayLevelSequenceByName("Tiny")
            }
        } else this.SetUiActive(!1)
    }
    jtC() {
        this.HtC = ModelManager_1.ModelManager.RhythmShipModel.GetLevelRedDotActive(this.yq), this.GetItem(11)
            .SetUIActive(this.HtC)
    }
    SetToggleSelect(t) {
        this.GetExtendToggle(0)
            .SetToggleState(t ? 1 : this.Rjt ? 2 : 0, !1)
    }
    LevelSequencePlayerPlay(t) {
        this.SPe?.PlayOrReplaySequenceByName(t)
    }
}
class RhythmShipChoseStarItem extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem]
        ]
    }
    SetLightItemActive(t) {
        this.GetItem(1)
            .SetUIActive(t)
    }
}
class RhythmShipLinkageBtnItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.OnClickLinkageBtnCallBack = void 0, this.BtC = () => {
            this.OnClickLinkageBtnCallBack?.()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UITexture],
            [2, UE.UIText]
        ], this.BtnBindInfo = [
            [0, this.BtC]
        ]
    }
    RefreshItem(t) {
        var i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(t ?
            "T_IconRhythmShipLevelPic02" : "T_IconRhythmShipLevelPic01");
        this.SetTextureByPath(i, this.GetTexture(1)), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(2), t ?
            "RhythmShipLevelToLinkageArea" : "RhythmShipLevelToNormalArea")
    }
}
//# sourceMappingURL=RhythmShipChoseLevelView.js.map
