"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.RouletteAssemblyView = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../Core/Common/Info"),
    Log_1 = require("../../../../Core/Common/Log"),
    CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    SortEntrance_1 = require("../../Common/FilterSort/Sort/View/SortEntrance"),
    PhantomInteractController_1 = require("../../Phantom/PhantomInteract/PhantomInteractController"),
    PhantomInteractModel_1 = require("../../Phantom/PhantomInteract/PhantomInteractModel"),
    SkipTaskManager_1 = require("../../SkipInterface/SkipTaskManager"),
    UiNavigationNewController_1 = require("../../UiNavigation/New/UiNavigationNewController"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../Util/ScrollView/LoopScrollView"),
    RouletteDefine_1 = require("../Data/RouletteDefine"),
    RouletteInputManager_1 = require("../RouletteInputManager"),
    RouletteAssemblyTabItem_1 = require("./Components/RouletteAssemblyTabItem"),
    RouletteAssemblyGridItem_1 = require("./RouletteAssemblyGridItem"),
    RouletteAssemblyTips_1 = require("./RouletteAssemblyTips");
class RouletteAssemblyView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.ts1 = void 0, this.vfo = void 0, this.Mfo = void 0, this.Efo = 1, this
            .ToggleLeft = void 0, this.ToggleRight = void 0, this.Sfo = void 0, this.yfo = void 0, this.Lfo = 0,
            this.Dfo = void 0, this.lqe = void 0, this.Rfo = void 0, this.Mpt = void 0, this.UOt = !0, this
            .nAd = void 0, this.RouletteUiItem = void 0, this.bkf = void 0, this.fpo = t => {
                this.ts1.OnRouletteTypeSwitch(t), this.nFm()
            }, this.Ufo = () => {
                var t = 0 === this.Afo ? 1 : 0;
                this.Afo = t
            }, this.cEa = () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "检测到输入设备变化,切换装配界面表现", ["新输入类型", Info_1
                    .Info.InputControllerType
                ]), this.xfo()
            }, this.wfo = t => {
                var i = this.Sfo?.GridIndex;
                this.Sfo = t, void 0 !== i && i !== this.Sfo.GridIndex && this.pfo.GetGridByIndex(i)
                    ?.SetGridToggleState(!1), this.pfo.SetCurrentGridByData(t), this.Afo = 1
            }, this.Bfo = (t, i) => {
                if (this.Sfo && 1 === i) return i = this.Sfo.GridIndex === t.GridIndex, Info_1.Info
                .IsInGamepad() && i && this.Ufo(), !i;
                return !0
            }, this.SelectAssemblyGridIndex = 0, this.TempKeepSelect = !1, this.NJp = () => {
                var t;
                this.Mfo.IsGridDisplaying(this.SelectAssemblyGridIndex) && (t = this.Mfo.UnsafeGetGridProxy(this
                            .SelectAssemblyGridIndex)
                        ?.GetRootItem()) && UiNavigationNewController_1.UiNavigationNewController
                    .SetNavigationFocusForView(t)
            }, this.cHe = () => {
                var t = new RouletteAssemblyGridItem_1.RouletteAssemblyGridItem;
                return t.BindOnExtendToggleStateChanged(this.bfo), t.BindOnCanExecuteChange(this.Vbt), t
            }, this.bfo = t => {
                var i = t.State,
                    e = t.Data,
                    t = t.MediumItemGrid;
                this.yfo = e, 1 === i && (this.Mfo.DeselectCurrentGridProxy(), this.Mfo.SelectGridProxy(e
                    .Index), this.qfo(), this.RefreshTips(), ModelManager_1.ModelManager.RouletteModel
                    .TryRemoveNewItem(this.yfo.Id)) && this.Mfo.RefreshGridProxy(t.GridIndex)
            }, this.Vbt = (t, i, e) => {
                return !this.yfo || 1 !== e || this.yfo.Id !== t.Id
            }, this.Xpt = () => {
                var t = this.yfo,
                    i = this.Sfo.DeepCopy(),
                    e = 2 === t.State;
                switch (t.State) {
                    case 2:
                        i.Id = 0, i.Name = void 0, i.State = 2, 0 === t.GridType ? ModelManager_1.ModelManager
                            .RouletteModel.SendExploreToolEquipLogData(t.Id, 0, this.ts1.CurrentRouletteType) :
                            2 === t.GridType && ModelManager_1.ModelManager.RouletteModel
                            .SendExploreToolEquipLogData(3001, 0, this.ts1.CurrentRouletteType, t.Id);
                        break;
                    case 0:
                        i.Id = t.Id, i.State = 1, 0 === t.GridType ? (0 !== (s = this.Sfo.Id) && ModelManager_1
                                .ModelManager.RouletteModel.SendExploreToolEquipLogData(s, 0, this.ts1
                                    .CurrentRouletteType), ModelManager_1.ModelManager.RouletteModel
                                .SendExploreToolEquipLogData(t.Id, 1, this.ts1.CurrentRouletteType)) : 2 === t
                            .GridType && (0 !== (s = this.Sfo.Id) && ModelManager_1.ModelManager.RouletteModel
                                .SendExploreToolEquipLogData(3001, 0, this.ts1.CurrentRouletteType, s),
                                ModelManager_1.ModelManager.RouletteModel.SendExploreToolEquipLogData(3001, 1,
                                    this.ts1.CurrentRouletteType, t.Id));
                        break;
                    case 1: {
                        i.Id = t.Id, i.State = 1;
                        var s = this.pfo.GetGridByValidId(t.Id),
                            h = s.Data;
                        h.Id = this.Sfo.Id, 0 === this.Sfo.Id ? (h.State = 2, h.Name = void 0) : h.State = 1, s
                            .RefreshGrid(h);
                        const o = h.DataIndex;
                        this.Gfo(o, h);
                        break
                    }
                }
                this.pfo.RefreshCurrentGridData(i);
                const o = this.Sfo.DataIndex;
                this.Gfo(o, i), this.Sfo = i, this.Esi(e), this.qfo(), this.Nfo()
            }, this.Ofo = (t, i) => {
                var e = t;
                let s = 0;
                if (this.TempKeepSelect) s = this.Mfo.GetSelectedGridIndex(), this.TempKeepSelect = !1;
                else
                    for (let t = 0; t < e.length; t++) 2 === e[t].State && (s = t);
                const h = this.ts1.OpenParam.SelectGridId;
                h && -1 !== (t = e.findIndex(t => t.Id === h)) && (s = t), this.kfo(s, e)
            }, this.Ffo = t => {
                this.OZt(1, t)
            }, this.Vfo = t => {
                this.OZt(13, t)
            }, this.Hfo = () => {
                this.jfo()
            }, this.Wfo = () => {
                this.CloseMe()
            }, this.Nfo = () => {
                Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "保存当前轮盘数据", ["Type", this.ts1
                    .CurrentRouletteType
                ]), ControllerHolder_1.ControllerHolder.RouletteController.SaveRouletteDataRequest(this.ts1
                    .CurrentRouletteListSaveData, t => {
                        t || this.fpo(this.ts1.CurrentRouletteType)
                    })
            }, this._Ia = t => {
                t = 1 === t ? 1 : 0;
                ModelManager_1.ModelManager.RouletteModel.SaveRouletteSelectConfig(t)
            }, this.CUf = () => {
                PhantomInteractController_1.PhantomInteractController.OpenPhantomVisionEditView()
            }
    }
    get pfo() {
        return this.ts1.GetRouletteComponent()
    }
    OnRegisterComponent() {
        this.OpenParam ? this.ts1 = this.OpenParam : Log_1.Log.CheckError() && Log_1.Log.Error("Phantom", 37,
            "[Roulette] 装配界面打开时未获取到参数"), this.ts1.RegisterView(this), this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIItem],
            [3, UE.UIExtendToggle],
            [4, UE.UIExtendToggle],
            [5, UE.UILoopScrollViewComponent],
            [6, UE.UIItem],
            [7, UE.UIItem],
            [8, UE.UIItem],
            [9, UE.UIItem],
            [10, UE.UIItem],
            [11, UE.UIExtendToggle],
            [12, UE.UIItem],
            [13, UE.UIText],
            [14, UE.UIItem],
            [15, UE.UIItem],
            [16, UE.UIItem]
        ], this.BtnBindInfo = [
            [3, this.Ffo],
            [4, this.Vfo],
            [11, this._Ia]
        ]
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerMainTypeChange, this.cEa),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRouletteItemSelect, this.wfo),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRouletteSaveDataChange, this.Hfo),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnRouletteItemUnlock, this.Ufo),
            EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.RouletteNavigationComponentEmit, this.NJp)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerMainTypeChange, this.cEa),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRouletteItemSelect, this.wfo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRouletteSaveDataChange, this.Hfo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnRouletteItemUnlock, this.Ufo),
            EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.RouletteNavigationComponentEmit, this.NJp)
    }
    async OnBeforeStartAsync() {
        this.RouletteUiItem = this.GetItem(1), this.Dfo = new ButtonItem_1.ButtonItem(this.GetItem(7)), this.Dfo
            .SetFunction(this.Xpt), this.Dfo.SetActive(!1), this.bkf = new ButtonItem_1.ButtonItem(this.GetItem(
                16)), this.bkf.SetFunction(this.CUf), this.bkf.SetUiActive(!1), this.lqe =
            new PopupCaptionItem_1.PopupCaptionItem(this.GetItem(0)), this.lqe.SetCloseCallBack(this.Wfo), this
            .ToggleLeft = this.GetExtendToggle(3), this.ToggleLeft.CanExecuteChange.Bind(() => this.$fo(this
                .ToggleLeft.ToggleState, 1)), this.ToggleRight = this.GetExtendToggle(4), this.ToggleRight
            .CanExecuteChange.Bind(() => this.$fo(this.ToggleRight.ToggleState, 13)), this.GetItem(9)
            .SetUIActive(!1), this.Mpt = new SortEntrance_1.SortEntrance(this.GetItem(10), this.Ofo), this.Mpt
            .SetActive(!1), this.Jfo();
        var t = [];
        this.Rfo = new RouletteAssemblyTips_1.RouletteAssemblyTips, t.push(this.Rfo.CreateByActorAsync(this
                .GetItem(8)
                .GetOwner())), this.nAd = new RouletteAssemblyTabItem_1.RouletteAssemblyTabItem, this.nAd
            .ToggleCallBack = this.fpo, t.push(this.nAd.CreateThenShowByActorAsync(this.GetItem(15)
                .GetOwner())), await Promise.all(t), this.Rfo.SetActive(!1), await this.ts1
        .OnBeforeStartAsync(), await this.nAd.Refresh(this.ts1.TypeList)
    }
    OnStart() {
        this.tpo(), this.ts1.Start()
    }
    OnBeforeDestroy() {
        this.ipo(), ModelManager_1.ModelManager.RouletteModel.SaveNewItemList(), this.vfo && (this.vfo
            .Destroy(), this.vfo = void 0), this.Mfo && (this.Mfo.ClearGridProxies(), this.Mfo = void 0), this
            .Sfo = void 0, this.Rfo.Destroy(), this.Dfo.Destroy(), this.lqe.Destroy(), this.Mpt.Destroy(), this
            .ToggleLeft = void 0, this.ToggleRight = void 0, this.ts1.Destroy()
    }
    OnBeforeShow() {
        this.UOt ? (this.nAd.SelectTab(this.ts1.CurrentRouletteType), this.UOt = !1) : (this.Esi(!0), Log_1.Log
                .CheckInfo() && Log_1.Log.Info("Phantom", 95, "刷新滑动列表2", ["this.ViewProxy.AssemblyGridDataMap",
                    this.ts1.AssemblyGridDataMap
                ])), this.ts1.BeforeShow(), this.Rfo?.RefreshPhantomInteractEquipmentPanel(), this.bkf
            ?.BindRedDot("RedDotPhantomInteractEditEntry")
    }
    OnAfterHide() {
        this.bkf?.UnBindGivenUid(0)
    }
    OnTick(t) {
        var [t, i] = this.vfo.Tick(t);
        this.pfo.Refresh(t, i)
    }
    nFm() {
        this.zfo(), this.Zfo(), this.epo(), this.pfo.SetAllGridToggleSelfInteractive(!0), this.pfo
            .AddAllGridToggleCanExecuteChangeEvent(this.Bfo), this.Afo = 0, this.jfo(), this.opo()
    }
    get Afo() {
        return this.Lfo
    }
    set Afo(t) {
        switch (this.Lfo = t) {
            case 0:
                this.pfo.SetTipsActive(!0), Info_1.Info.IsInTouch() ? (this.pfo.RefreshTipsByText(
                            "Text_ExploreToolsChooseMobile_Text"), this.pfo.SetNameVisible(!1), this.pfo
                        .SetRingVisible(!1)) : Info_1.Info.IsInGamepad() ? (this.pfo.RefreshTipsByText(
                        "Text_ExploreToolsChoosePC_Text"), this.pfo.SetRingVisible(!0)) : Info_1.Info
                    .IsInKeyBoard() && (this.pfo.RefreshTipsByText("Text_ExploreToolsChoosePC_Text"), this.pfo
                        .SetRingVisible(!1)), this.vfo.ActivateInput(!0);
                break;
            case 1:
                this.pfo.SetTipsActive(!1), this.pfo.SetRingVisible(!1), Info_1.Info.IsInTouch() && this.pfo
                    .SetNameVisible(!0), this.vfo.ActivateInput(!1), this.rpo(), this.Esi(), this.qfo()
        }
    }
    GetGuideUiItemAndUiItemForShowEx(t) {
        var i;
        if (1 === t.length || isNaN(Number(t[0]))) return i = Number(t[0]), (i = this.Mfo
            ?.GetGridAndScrollToByJudge(i, (t, i) => t === i.Id)) ? [i, i] : void 0;
        Log_1.Log.CheckError() && Log_1.Log.Error("Guide", 53, "聚焦引导extraParam项配置有误", ["configParams", t])
    }
    epo() {
        this.pfo.RefreshRouletteType()
    }
    Zfo() {
        this.pfo.RefreshRoulettePlatformType()
    }
    zfo() {
        this.pfo.RefreshRouletteInputType();
        var t = Info_1.Info.IsInGamepad();
        this.GetItem(12)
            .SetUIActive(t), t && (t = 1 === ModelManager_1.ModelManager.RouletteModel
            .GetRouletteSelectConfig() ? 1 : 0, this.GetExtendToggle(11)
                .SetToggleState(t, !1), t = this.GetText(13), LguiUtil_1.LguiUtil.SetLocalTextNew(t,
                    "Text_ExploreToolsClose_Text"))
    }
    xfo() {
        this.zfo(), this.tpo(), this.Afo = 0, this.opo()
    }
    tpo() {
        this.vfo?.Destroy(), this.vfo = void 0;
        var t = this.GetItem(1)
            .GetLGUISpaceAbsolutePosition(),
            t = RouletteInputManager_1.AngleCalculator.ConvertLguiPosToScreenPos(t.X, t.Y),
            i = CommonParamById_1.configCommonParamById.GetFloatConfig("Roulette_Assembly_Gamepad_DeadLimit");
        this.vfo = new RouletteInputManager_1.rouletteInputManager[Info_1.Info.InputControllerMainType](t, 0,
            void 0, i), this.vfo.BindEvent(), this.vfo.OnInit(), this.vfo.SetIsNeedEmpty(!0)
    }
    opo() {
        this.pfo.Reset();
        let t = void 0;
        var i;
        void 0 === (t = this.ts1.OpenParam.SelectGridId ? this.pfo.GetGridByValidId(this.ts1.OpenParam
                .SelectGridId) : t) && (i = this.ts1.OpenParam.SelectGridIndex ?? 0, t = this.pfo
                .GetGridByIndex(i)), t.SetGridToggleState(!0, !1), t.SetGridEquipped(!0), this.wfo(t.Data),
            Info_1.Info.IsInGamepad() ? this.Afo = 0 : this.Afo = 1
    }
    Jfo() {
        this.Mfo = new LoopScrollView_1.LoopScrollView(this.GetLoopScrollViewComponent(5), this.GetItem(6)
            .GetOwner(), this.cHe)
    }
    lpo(t) {
        t = this.pfo.GetGridByValidId(t.Id);
        return t ? t.Data.GridIndex + 1 : 0
    }
    Esi(t = !1) {
        if (this.Sfo) {
            var i = this.Sfo.GridType,
                e = this.ts1.AssemblyGridDataMap.get(i) ?? [],
                s = [];
            for (let t = 0; t < e.length; t++) {
                var h = e[t];
                if (2 === i)
                    if (e[t].ItemType !== this.Efo) continue;
                h.State = this._po(e[t], this.Sfo), h.RelativeIndex = this.lpo(e[t]), s.push(h)
            }
            this.TempKeepSelect = t, this.RefreshItemFilterSort(30, s)
        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "未收到选中轮盘格子数据,无法刷新")
    }
    kfo(t, i) {
        this.yfo = void 0, this.Mfo.DeselectCurrentGridProxy(), this.GetLoopScrollViewComponent(5)
            .RootUIComp.SetUIActive(0 < i.length), this.GetItem(9)
            .SetUIActive(i.length <= 0), 0 < i.length ? (this.Mfo.ReloadData(i), this.Mfo.ScrollToGridIndex(t),
                this.Mfo.SelectGridProxy(t, !0), this.SelectAssemblyGridIndex = t) : (Info_1.Info
            .IsInGamepad() && (this.Afo = 0), this.Rfo.SetActive(!1), this.qfo(), this.bkf?.SetUiActive(!1),
                this.SelectAssemblyGridIndex = -1)
    }
    _po(t, i) {
        let e = 0,
            s = [];
        return 2 === i.GridType ? s.push(this.ts1.CurrentRouletteListSaveData.ExtraItemId) : s = this.ts1
            .CurrentRouletteListSaveData.RouletteIdList, s.includes(t.Id) && (e = 1), e = t.Id === i.Id ? 2 : e
    }
    qfo() {
        if (this.GetItem(14)
            .SetUIActive(!1), this.yfo) {
            if (0 === this.yfo.GridType) {
                var i = ConfigManager_1.ConfigManager.RouletteConfig.GetExploreConfigById(this.yfo.Id);
                if (!i) return;
                if (!(ControllerHolder_1.ControllerHolder.RouletteController.CheckCanExploreSkillEquip(this.yfo
                        .Id) && i.AssemblyEquipButton)) return this.Dfo.SetActive(!1), void this.GetItem(14)
                    .SetUIActive(!0)
            }
            let t = void 0;
            switch (this.yfo.State) {
                case 2:
                    t = "Text_PhantomTakeOff_Text";
                    break;
                case 1:
                    t = "Text_PhantomReplace_Text";
                    break;
                case 0:
                    t = "Text_PhantomPutOn_Text"
            }
            this.Dfo.SetShowText(t), this.Dfo.SetActive(!0)
        } else this.Dfo.SetActive(!1), this.bkf?.SetUiActive(!1)
    }
    Gfo(t, i) {
        var e;
        2 === i.GridType ? this.ts1.CurrentRouletteListSaveData.ExtraItemId = i.Id : (e = this.ts1
            .CurrentRouletteListSaveData.RouletteIdList, 0 <= t && t < e.length && (e[t] = i.Id))
    }
    RefreshItemFilterSort(t, i) {
        this.Mpt.UpdateData(t, i), this.Mpt.SetActive(!1)
    }
    RefreshTips() {
        let t = void 0;
        switch (this.yfo.GridType) {
            case 1:
                return this.Rfo.SetActive(!1), void this.bkf?.SetUiActive(!1);
            case 0:
                this.Rfo.SetActive(!0), t = this.upo(this.yfo);
                break;
            case 2:
                this.Rfo.SetActive(!0), t = this.cpo(this.yfo)
        }
        this.Rfo.Refresh(t), this.bkf?.SetUiActive(t.ShowPhantomInteractEquipment)
    }
    upo(t) {
        var i = new RouletteDefine_1.AssemblyTipsData,
            e = ConfigManager_1.ConfigManager.RouletteConfig.GetExploreConfigById(t.Id);
        i.GridType = 0, i.GridId = t.Id, i.TextMain = e.CurrentSkillInfo, i.IsIconTexture = !1, i.IconPath = e
            .BackGround, i.HelpId = e?.HelpId ?? 0, i.Title = t.Name, i.CanSetItemNum = ModelManager_1
            .ModelManager.RouletteModel.GetExploreSkillShowSetNumById(t.Id), i.NeedItemMap = e.Cost, i
            .ShowPhantomInteractEquipment = PhantomInteractModel_1.PhantomInteractModel
            .CheckIsPhantomInteractExploreTool(t.Id);
        const s = new Set;
        return e.Authorization.forEach((t, i) => {
            s.add(t)
        }), i.Authorization = Array.from(s), i
    }
    cpo(t) {
        var i = new RouletteDefine_1.AssemblyTipsData,
            e = ConfigManager_1.ConfigManager.InventoryConfig.GetItemConfig(t.Id);
        if (i.GridType = 2, i.GridId = t.Id, i.BgQuality = e.QualityId, i.Title = t.Name, i.TextMain = e
            .AttributesDescription, i.TextSub = e.BgDescription, e.ItemAccess && 0 < e.ItemAccess?.length)
            for (const h of e.ItemAccess) {
                var s = ConfigManager_1.ConfigManager.GetWayConfig.GetConfigById(h);
                s && (s = {
                    Id: h,
                    Type: s?.Type,
                    Text: s?.Description,
                    SortIndex: s?.SortIndex,
                    Function: () => {
                        SkipTaskManager_1.SkipTaskManager.RunByConfigId(h, t.Id)
                    }
                }, i.GetWayData.push(s))
            }
        return i
    }
    rpo() {
        if (this.Sfo) {
            var i = 2 === this.Sfo.GridType;
            if (this.GetItem(2)
                .SetUIActive(i), i) {
                let t = this.Efo;
                i = this.Sfo.Id;
                0 !== i && (t = ControllerHolder_1.ControllerHolder.SpecialItemController.IsSpecialItem(i) ?
                        13 : 1, this.Efo = t), (1 === t ? this.ToggleLeft : this.ToggleRight)
                    .SetToggleState(1)
            }
        } else Log_1.Log.CheckInfo() && Log_1.Log.Info("Phantom", 37, "未收到选中轮盘格子数据,无法刷新")
    }
    $fo(t, i) {
        return !t || this.Efo !== i
    }
    OZt(t, i) {
        1 === i && this.Efo !== t && (this.Efo = t, (1 === this.Efo ? this.ToggleRight : this.ToggleLeft)
            .SetToggleState(0), this.Esi())
    }
    jfo() {
        this.qfo()
    }
    ipo() {
        var t = this.ts1.OpenParam.EndSwitchSkillId;
        void 0 !== t && (ModelManager_1.ModelManager.ExploreModel.SetExploreSkillId(t, 0,
                "RouletteAssemblyView.SetExploreSkill"), ControllerHolder_1.ControllerHolder
            .RouletteController.ExploreSkillSetRequest(t))
    }
}
exports.RouletteAssemblyView = RouletteAssemblyView;
//# sourceMappingURL=RouletteAssemblyView.js.map
