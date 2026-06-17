"use strict";
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.PnlHeadBox = exports.PnlTeam = exports.BtnGo = exports.TargetTog = exports.HonamiStoryLevelInfoView =
    void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LocalStorage_1 = require("../../../Common/LocalStorage"),
    LocalStorageDefine_1 = require("../../../Common/LocalStorageDefine"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiManager_1 = require("../../../Ui/UiManager"),
    LevelSequencePlayer_1 = require("../../Common/LevelSequencePlayer"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    DifficultUnlockTipView_1 = require("../../InstanceDungeon/DifficultUnlockTipView"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    HonamiStoryController_1 = require("../HonamiStoryController"),
    HonamiStoryDefine_1 = require("../HonamiStoryDefine"),
    HonamiStoryBozaiTalkPanel_1 = require("./Items/HonamiStoryBozaiTalkPanel"),
    HonamiStoryProfitPanel_1 = require("./Items/HonamiStoryProfitPanel"),
    HonamiStoryQuestPanel_1 = require("./Items/HonamiStoryQuestPanel"),
    safeColor = UE.Color.FromHex("#59859C"),
    averageColor = UE.Color.FromHex("#6982D1"),
    hardColor = UE.Color.FromHex("#A04661");
class HonamiStoryLevelInfoView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.qZm = 0, this.OZm = 0, this.GZm = 0, this.FZm = 0, this.lqe = void 0, this
            .S9_ = void 0, this.ofm = void 0, this.nfm = void 0, this.sfm = void 0, this.afm = void 0, this
            .kfm = void 0, this.SPm = void 0, this.Hea = void 0, this.RAm = new Map([
                [1, 11],
                [2, 11],
                [3, 12],
                [4, 12],
                [5, 12]
            ]), this.Wim = void 0, this.hfm = void 0, this.ufm = 1, this.lfm = 1, this._fm = 1, this.g0m = !1,
            this.cfm = void 0, this.hvm = !1, this.lvm = !1, this._vm = !1, this.pcr = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(HonamiStoryDefine_1
                    .HONAMI_HELP_READYGO)
            }, this.Jvt = () => {
                this.CloseMe()
            }, this.sh_ = () => {
                0 !== this.hfm && this.dfm(0)
            }, this.nh_ = () => {
                this._vm ? 1 !== this.hfm && (LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                    .ELocalStoragePlayerKey.HonamiStorySelectLvTowerUnLockTogRedDot) && (this.nfm
                    .SetRedDotShow(!1), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                        .ELocalStoragePlayerKey.HonamiStorySelectLvTowerUnLockTogRedDot, !1)), this.dfm(
                    1)) : (ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                    "HonamiStory_TowerUnlockedPrompt"), this.nfm.GetTog.SetToggleState(0, !1))
            }, this.Bpt = i => i !== this.hfm, this.PNm = "", this.$An = i => {
                "Enter04" === i && this.PNm && this.SetTextureByPath(this.PNm, this.GetTexture(0))
            }, this.mfm = () => {
                switch (this.hfm) {
                    case 0:
                        if (!(this.ufm > this.qZm)) return;
                        --this.ufm, this.lfm = this.ufm;
                        break;
                    case 1:
                        if (!(this.ufm > this.GZm)) return;
                        --this.ufm, this._fm = this.ufm
                }
                var i = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetDangerLevelConfig(this.ufm);
                this.cfm = i.DangerLv, this.iHd(), this.ffm(), this.uvm(), this.sfm.SetCostData(i.ConsumeItems)
            }, this.Cfm = () => {
                switch (this.hfm) {
                    case 0:
                        if (!(this.ufm < this.OZm)) return;
                        this.ufm += 1, this.lfm = this.ufm;
                        break;
                    case 1:
                        if (!(this.ufm < this.FZm)) return;
                        this.ufm += 1, this._fm = this.ufm
                }
                var i = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetDangerLevelConfig(this.ufm);
                this.cfm = i.DangerLv, this.iHd(), this.ffm(), this.uvm(), this.sfm.SetCostData(i.ConsumeItems)
            }, this.C0m = () => {
                this.g0m = 1 === this.GetExtendToggle(16)
                    .GetToggleState(), this.sfm.RefreshView()
            }
    }
    get GetCurTarget() {
        return this.hfm
    }
    get GetCurDangerLv() {
        return this.ufm
    }
    get GetIsBuySafe() {
        return this.g0m
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UITexture],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UIText],
            [7, UE.UIItem],
            [8, UE.UITexture],
            [9, UE.UIText],
            [10, UE.UITexture],
            [11, UE.UIItem],
            [12, UE.UISprite],
            [13, UE.UIButtonComponent],
            [14, UE.UIButtonComponent],
            [15, UE.UISprite],
            [16, UE.UIExtendToggle],
            [17, UE.UIText],
            [18, UE.UITexture],
            [19, UE.UIText],
            [20, UE.UIItem],
            [21, UE.UIText],
            [22, UE.UIItem],
            [23, UE.UIItem],
            [24, UE.UIText]
        ], this.BtnBindInfo = [
            [13, this.mfm],
            [14, this.Cfm],
            [16, this.C0m]
        ]
    }
    async OnBeforeStartAsync() {
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.ofm = new TargetTog, this.ofm.CanToggleChange =
            this.Bpt, this.nfm = new TargetTog, this.nfm.CanToggleChange = this.Bpt, this.sfm = new BtnGo, this
            .afm = new PnlTeam, this.S9_ = new HonamiStoryQuestPanel_1.HonamiStoryQuestPanel, this.kfm =
            new HonamiStoryBozaiTalkPanel_1.HonamiStoryBozaiTalkPanel, this.SPm = new HonamiStoryProfitPanel_1
            .HonamiStoryProfitPanel, this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem);
        var i = [this.lqe.CreateThenShowByActorAsync(this.GetItem(1)
            .GetOwner()), this.ofm.CreateThenShowByActorAsync(this.GetItem(3)
            .GetOwner()), this.nfm.CreateThenShowByActorAsync(this.GetItem(4)
            .GetOwner()), this.sfm.CreateThenShowByActorAsync(this.GetItem(20)
            .GetOwner()), this.afm.CreateThenShowByActorAsync(this.GetItem(7)
            .GetOwner()), this.S9_.CreateThenShowByActorAsync(this.GetItem(2)
            .GetOwner()), this.kfm.CreateThenShowByActorAsync(this.GetItem(22)
            .GetOwner()), this.SPm.CreateThenShowByActorAsync(this.GetItem(23)
            .GetOwner())];
        await Promise.all(i), this.lqe.SetHelpCallBack(this.pcr), this.lqe.SetCloseCallBack(this.Jvt), this
            .Wim = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData(), this.Wim && (i =
                ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryActivityConfig(this.Wim.Id), this
                .qZm = i.OriAreaDangerLevel, this.OZm = i.MaxAreaDangerLevel, this.GZm = i
                .OriTopTowerDangerLevel, this.FZm = i.MaxTopTowerDangerLevel, this.sfm.SetPnlSelectLv(this),
                this.hvm = ModelManager_1.ModelManager.FunctionModel.IsOpen(10121), this.lvm = ModelManager_1
                .ModelManager.FunctionModel.IsOpen(10115), this._vm = ModelManager_1.ModelManager.FunctionModel
                .IsOpen(10120), this.hvm ? this.lfm = this.Wim.CurHonamiLv : this.lfm = this.Wim
                .GetCurrentProgressAreaDataId(), this._fm = this.Wim.CurTowerLv, this._vm ? this.dfm(this.Wim
                    .CurTarget) : (this.dfm(0), this.PNm = ConfigManager_1.ConfigManager.HonamiStoryConfig
                    .GetHonamiStoryAreaConfig(this.lfm)
                    .LvSelectBgPath), this.SetTextureByPath(this.PNm, this.GetTexture(0)), i = ConfigManager_1
                .ConfigManager.HonamiStoryConfig.GetDangerLevelConfig(this.ufm), this.cfm = i.DangerLv,
                await this.lqe.SetCurrencyItemList([this.Wim.OutCoinItemId]), this.ofm.RefreshTog(0, !0), this
                .ofm.OnClickToggleBack = this.sh_, this.ofm.SetRedDotShow(!1), this.nfm.RefreshTog(1, this._vm),
                this.nfm.OnClickToggleBack = this.nh_, this.nfm.SetRedDotShow(!1), this.S9_.Refresh(0 === this
                    .hfm), this.SPm.RefreshNormal(), this.iHd(), this.ffm(), this.uvm(), this.sfm.SetCostData(i
                    .ConsumeItems), this.sfm.SetRedDotShow(!1), i = ModelManager_1.ModelManager.HonamiStoryModel
                .GetRandomDialogData(1), this.kfm.SetTalkInfoTextAndPlayAudio(i))
    }
    OnBeforeShow() {
        this.afm.RefreshView(), this.S9_.Refresh(0 === this.hfm), this.SPm.RefreshNormal(), this.AEm(), this
            .DEm(), this.sfm.RefreshView()
    }
    OnAfterShow() {
        this.q0m(), this.JCm();
        let i = 13;
        !this.hvm && this.RAm.has(this.ufm) && (i = this.RAm.get(this.ufm));
        var t = ModelManager_1.ModelManager.HonamiStoryModel.GetRandomDialogData(i);
        this.kfm.SetTalkInfoTextAndPlayAudio(t)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnActivitySequenceEmitEvent, this.$An)
    }
    OnBeforeHide() {
        this.Wim.CurTarget = this.hfm, this.Wim.CurHonamiLv = this.lfm, this.Wim.CurTowerLv = this._fm
    }
    GetCurSafeLeavePrice() {
        return this.lvm && 0 === this.hfm && this.g0m ? ConfigManager_1.ConfigManager.HonamiStoryConfig
            .GetDangerLevelConfig(this.ufm)
            .SafeLeavePrice : 0
    }
    q0m() {
        var i = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .HonamiStorySelectLvAreaUnLockTips) ?? void 0;
        if (i)
            for (const s of [...i.keys()].sort((i, t) => i - t))
                if (i.get(s)) {
                    var t, e = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetHonamiStoryAreaConfig(s);
                    if (e && e.UnLockTips) return (t = new DifficultUnlockTipView_1.DifficultUnlockTipsData)
                        .Text = e.UnLockTips, UiManager_1.UiManager.OpenView("DifficultUnlockTipView", t), i
                        .set(s, !1), void LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1
                            .ELocalStoragePlayerKey.HonamiStorySelectLvAreaUnLockTips, i)
                }
    }
    JCm() {
        var i = LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
            .HonamiStorySelectLvTowerUnLockTips) ?? !0;
        this._vm && i && ((i = new DifficultUnlockTipView_1.DifficultUnlockTipsData)
            .Text = "HonamiStory_LevelUnlocked_6", UiManager_1.UiManager.OpenView("DifficultUnlockTipView",
                i), this.nfm.SetRedDotShow(!0), this.sfm.SetRedDotShow(!0), LocalStorage_1.LocalStorage
            .SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey.HonamiStorySelectLvTowerUnLockTogRedDot,
                !0), LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .HonamiStorySelectLvTowerUnLockBtnGoRedDot, !0), LocalStorage_1.LocalStorage.SetPlayer(
                LocalStorageDefine_1.ELocalStoragePlayerKey.HonamiStorySelectLvTowerUnLockTips, !1))
    }
    AEm() {
        var i;
        this.hvm || (i = this.Wim.GetHonamiStoryAreaDataList()
            .length, this.ufm <= i && this.Wim.GetHonamiStoryAreaData(this.ufm)
            .IsAreaCanEnter && (this.ofm.SetRedDotShow(!0), this.sfm.SetRedDotShow(!0)))
    }
    DEm() {
        LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .HonamiStorySelectLvTowerUnLockTogRedDot) && this.nfm.SetRedDotShow(!0), LocalStorage_1
            .LocalStorage.GetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                .HonamiStorySelectLvTowerUnLockBtnGoRedDot) && this.sfm.SetRedDotShow(!0)
    }
    dfm(i) {
        switch (i) {
            case 0:
                this.hfm = 0, this.ufm = this.lfm, this.ofm.GetTog.SetToggleState(1, !1), this.nfm.GetTog
                    .SetToggleState(0, !1), this.PNm = ConfigManager_1.ConfigManager.UiResourceConfig
                    .GetResourcePath("HonamiSelectLvBg1");
                break;
            case 1:
                this.hfm = 1, this.ufm = this._fm, this.ofm.GetTog.SetToggleState(0, !1), this.nfm.GetTog
                    .SetToggleState(1, !1), this.PNm = ConfigManager_1.ConfigManager.UiResourceConfig
                    .GetResourcePath("HonamiSelectLvBg2")
        }
        this.Hea?.StopSequenceByKey("Switch"), this.Hea?.PlayLevelSequenceByName("Switch");
        var i = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetDangerLevelConfig(this.ufm),
            t = (this.cfm = i.DangerLv, this.iHd(), this.ffm(), 0 === this.hfm);
        this.S9_.Refresh(t), this.GetText(24)
            .SetUIActive(t), this.GetText(6)
            .SetUIActive(t), this.uvm(), this.sfm.SetCostData(i.ConsumeItems)
    }
    iHd() {
        var i, t = ConfigManager_1.ConfigManager.HonamiStoryConfig.GetDangerLevelConfig(this.ufm);
        0 === this.hfm ? ModelManager_1.ModelManager.FunctionModel.IsOpen(10121) ? LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(21), "HonamiStory_FreeRegionName") : (i = this.Wim
                .GetHonamiStoryAreaData(this.ufm)
                .Config.LvSelectName, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(21), i)) : (i = this.Wim
                .TowerName, LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(21), i)), this.GetText(5)
            .SetText(t.LvShow), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(6), t.FallQuaId)
    }
    uvm() {
        var i, t = this.GetExtendToggle(16),
            e = this.GetText(17),
            s = this.GetTexture(18),
            h = this.GetText(19);
        0 === this.hfm ? this.lvm ? (t.RootUIComp.SetUIActive(!0), e.SetUIActive(!0), s.SetUIActive(!0), h
            .SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(17),
                "HonamiStory_ExtractionChargeBuy"), i = ConfigManager_1.ConfigManager.InventoryConfig
            .GetItemConfigData(this.Wim.OutCoinItemId)
            .Icon, this.SetTextureByPath(i, this.GetTexture(18)), i = ConfigManager_1.ConfigManager
            .HonamiStoryConfig.GetDangerLevelConfig(this.ufm), this.GetText(19)
            .SetText(i.SafeLeavePrice.toString())) : (t.RootUIComp.SetUIActive(!1), e.SetUIActive(!0), s
            .SetUIActive(!1), h.SetUIActive(!1), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(17),
                "HonamiStory_DepartAnytime")) : (t.RootUIComp.SetUIActive(!1), e.SetUIActive(!0), s
            .SetUIActive(!1), h.SetUIActive(!0), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(17),
                "HonamiStory_PassFloors"), i = this.Wim.GetMaxFloorByDangerLv(this.ufm), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(19), "HonamiStory_PassFloorsNumbers", i))
    }
    ffm() {
        var e = this.GetButton(13),
            s = this.GetButton(14),
            h = this.GetSprite(12),
            i = this.GetSprite(15),
            t = this.GetText(9),
            o = this.GetTexture(10),
            r = this.GetTexture(8),
            a = (e.RootUIComp.SetUIActive(this.hvm), s.RootUIComp.SetUIActive(this.hvm), h.SetUIActive(this
                .hvm), i.SetUIActive(!this.hvm), "RomanNum" + this.ufm.toString());
        if (this.hvm) {
            let i = 0,
                t = 0;
            switch (this.hfm) {
                case 0:
                    i = this.qZm, t = this.OZm;
                    break;
                case 1:
                    i = this.GZm, t = this.FZm
            }
            e.SetSelfInteractive(this.ufm !== i), s.SetSelfInteractive(this.ufm !== t), this.SetSpriteByPath(
                ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(a), h, !1)
        } else this.SetSpriteByPath(ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(a), i, !1);
        let n = "";
        switch (this.cfm) {
            case 1:
                LguiUtil_1.LguiUtil.SetLocalTextNew(t, "HonamiStory_easy"), t.SetColor(safeColor), o.SetColor(
                    safeColor), n = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    "DangerLvBg1");
                break;
            case 2:
                LguiUtil_1.LguiUtil.SetLocalTextNew(t, "HonamiStory_medium"), t.SetColor(averageColor), o
                    .SetColor(averageColor), n = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                        "DangerLvBg2");
                break;
            case 3:
                LguiUtil_1.LguiUtil.SetLocalTextNew(t, "HonamiStory_hard"), t.SetColor(hardColor), o.SetColor(
                    hardColor), n = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(
                    "DangerLvBg3")
        }
        this.SetTextureByPath(n, r)
    }
    OnBeforeDestroy() {
        this.Hea?.Clear(), this.Hea = void 0
    }
}
exports.HonamiStoryLevelInfoView = HonamiStoryLevelInfoView;
class TargetTog extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.DKi = !1, this.Target = void 0, this.OnClickToggleBack = void 0, this
            .CanToggleChange = void 0, this.pfm = () => {
                this.OnClickToggleBack?.()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIExtendToggle],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.pfm]
        ]
    }
    OnStart() {
        this.GetExtendToggle(0)
            .CanExecuteChange.Bind(() => !this.CanToggleChange || this.CanToggleChange(this.Target))
    }
    RefreshTog(i, t) {
        this.Target = i, this.DKi = t, this.GetItem(1)
            .SetUIActive(this.DKi), this.GetItem(2)
            .SetUIActive(!this.DKi)
    }
    get GetTog() {
        return this.GetExtendToggle(0)
    }
    SetRedDotShow(i) {
        this.GetItem(3)
            .SetUIActive(i)
    }
}
exports.TargetTog = TargetTog;
class BtnGo extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.hgi = 0, this.vfm = 0, this.v0m = void 0, this.dvm = !1, this.kkm = new Map,
            this.yfm = () => {
                var t = ModelManager_1.ModelManager.HonamiStoryModel.GetAllRoleIdList();
                if (!t || 0 === t.length || t.every(i => 0 === i)) ControllerHolder_1.ControllerHolder
                    .ScrollingTipsController.ShowTipsByTextId("HonamiStory_Tips_TeamUnderstaffed");
                else if (this.v0m) {
                    var t = ModelManager_1.ModelManager.HonamiStoryModel.GetBackPackData(1);
                    if (0 < t.GetOverflowCapacity())(t = new ConfirmBoxDefine_1.ConfirmBoxDataNew(418))
                        .FunctionMap.set(2, this.Mfm), ControllerHolder_1.ControllerHolder.ConfirmBoxController
                        .ShowConfirmBoxNew(t);
                    else if (ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(this.vfm) >= this
                        .hgi) {
                        t = 1 === this.v0m.GetCurTarget;
                        let i = this.v0m.GetIsBuySafe;
                        t && (i = !1, LocalStorage_1.LocalStorage.GetPlayer(LocalStorageDefine_1
                                .ELocalStoragePlayerKey.HonamiStorySelectLvTowerUnLockBtnGoRedDot)) &&
                            LocalStorage_1.LocalStorage.SetPlayer(LocalStorageDefine_1.ELocalStoragePlayerKey
                                .HonamiStorySelectLvTowerUnLockBtnGoRedDot, !1), this._pm(t),
                            HonamiStoryController_1.HonamiStoryController.SendHonamiStoryItemEnterRequest(t,
                                this.v0m.GetCurDangerLv, i)
                    } else ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId(
                        "HonamiStory_InsufficientBalance")
                }
            }, this.Mfm = () => {
                HonamiStoryController_1.HonamiStoryController.OpenHonamiStoryBag()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UIItem],
            [3, UE.UITexture],
            [4, UE.UIText],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.yfm]
        ]
    }
    SetPnlSelectLv(i) {
        this.v0m = i, this.dvm = ModelManager_1.ModelManager.FunctionModel.IsOpen(10121);
        i = ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData();
        i && (this.vfm = i.OutCoinItemId)
    }
    SetCostData(i) {
        this.kkm = i, this.RefreshView()
    }
    RefreshView() {
        var i = this.GetTexture(3),
            t = this.GetText(4),
            e = this.GetItem(5);
        let s = this.v0m.GetCurSafeLeavePrice();
        this.dvm && (s += this.kkm.get(this.vfm) ?? 0);
        var h = 0 < s,
            e = (e.SetUIActive(h), ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfigData(this.vfm));
        e && (this.SetTextureByPath(e.Icon, i), this.hgi = s, t.SetText(this.hgi.toString()), h = ModelManager_1
            .ModelManager.InventoryModel.GetItemCountByConfigId(this.vfm) >= this.hgi, t.SetChangeColor(!h,
                t.changeColor))
    }
    _pm(i) {
        var t;
        i ? HonamiStoryController_1.HonamiStoryController.SetHonamiStoryLoadingInfoByTimingOnly(7) : (i =
            ModelManager_1.ModelManager.HonamiStoryModel.GetActivityData()) && (i.IsAllAreaPass() ?
            HonamiStoryController_1.HonamiStoryController.SetHonamiStoryLoadingInfoByTimingOnly(6) : (t = i
                .GetCurrentProgressAreaDataId(), (i = i.GetHonamiStoryAreaData(t)) && i.IsAreaCanEnter && (
                    t = i.Config.MainBTId, HonamiStoryController_1.HonamiStoryController
                    .SetHonamiStoryLoadingInfoByBtId(t))))
    }
    SetRedDotShow(i) {
        this.GetItem(2)
            .SetUIActive(i)
    }
}
exports.BtnGo = BtnGo;
class PnlTeam extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.Sfm = [], this.Mfm = () => {
            HonamiStoryController_1.HonamiStoryController.OpenHonamiStoryBag()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIButtonComponent],
            [1, UE.UIText],
            [2, UE.UISprite],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem]
        ], this.BtnBindInfo = [
            [0, this.Mfm]
        ]
    }
    OnStart() {
        this.Efm(), this.RefreshView()
    }
    Efm() {
        var t = this.GetItem(3),
            e = this.GetItem(4);
        let s = void 0;
        for (let i = 0; i < HonamiStoryDefine_1.HONAMI_ROLE_TEAM_COUNT; ++i) {
            s = 0 === i ? e : LguiUtil_1.LguiUtil.CopyItem(e, t);
            var h = new PnlHeadBox;
            h.CreateThenShowByActor(s.GetOwner()), this.Sfm.push(h)
        }
    }
    RefreshView() {
        var i = ModelManager_1.ModelManager.HonamiStoryModel.GetPlayerData()
            .PowerLevel,
            i = (this.GetText(1)
                .SetText(i.toString()), ModelManager_1.ModelManager.HonamiStoryModel.QuickAllCheck(!1)),
            t = (this.GetSprite(2)
                .SetUIActive(i), this.GetItem(5)
                .SetUIActive(i), ModelManager_1.ModelManager.HonamiStoryModel.GetAllRoleIdList());
        if (t)
            for (let i = 0; i < this.Sfm.length; ++i) i < t.length ? this.Sfm[i].RefreshView(t[i]) : this.Sfm[i]
                .RefreshView(0)
    }
}
exports.PnlTeam = PnlTeam;
class PnlHeadBox extends UiPanelBase_1.UiPanelBase {
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UISprite],
            [1, UE.UITexture]
        ]
    }
    RefreshView(i) {
        var t, e;
        this.GetSprite(0)
            .SetUIActive(0 === i), this.GetTexture(1)
            .SetUIActive(0 !== i), 0 !== i && (t = ConfigManager_1.ConfigManager.RoleConfig.GetRoleConfig(i)) &&
            (e = (void 0 !== (e = ModelManager_1.ModelManager.RoleSkinModel.GetRoleSkinDataByRoleId(i)) ? e
                    .GetRoleSkinConfig() : t)
                .RoleHeadIconLarge, this.SetRoleIconByRoleIdOrSkinId(e, this.GetTexture(1), i, t.SkinId))
    }
}
exports.PnlHeadBox = PnlHeadBox;
//# sourceMappingURL=HonamiStoryLevelInfoView.js.map
