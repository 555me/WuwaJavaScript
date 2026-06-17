"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TrapDefenseTalentTreeView = void 0;
const puerts_1 = require("puerts"),
    UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiTickViewBase_1 = require("../../../../Ui/Base/UiTickViewBase"),
    PopupCaptionItem_1 = require("../../../../Ui/Common/PopupCaptionItem"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    CommonCurrencyItem_1 = require("../../../Common/CommonCurrencyItem"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    GenericScrollViewNew_1 = require("../../../Util/ScrollView/GenericScrollViewNew"),
    TrapDefenseTalentLockItem_1 = require("./TrapDefenseTalentLockItem"),
    TrapDefenseTalentTreeDetailPanel_1 = require("./TrapDefenseTalentTreeDetailPanel"),
    TrapDefenseTalentTreeRowItem_1 = require("./TrapDefenseTalentTreeRowItem"),
    TrapDefenseTalentUnlockItem_1 = require("./TrapDefenseTalentUnlockItem"),
    GRID_START_POS = -162;
class TrapDefenseTalentTreeView extends UiTickViewBase_1.UiTickViewBase {
    constructor() {
        super(...arguments), this.Qyi = void 0, this.m8t = void 0, this.s$c = void 0, this.Fhd = void 0, this
            .a$c = void 0, this.BZa = void 0, this.u1d = void 0, this.Hea = void 0, this.Qjd = !1, this.h$c =
        () => {
                var e = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelTalentTree.SelectedNode;
                e && ControllerHolder_1.ControllerHolder.TrapDefenseController.RequestTrapDefenseTechUnlock(e
                    .Id)
            }, this.l$c = (e, t) => {
                this.Clo(), this._$c(), t && (this.Qjd = !0)
            }, this.AOe = () => {
                this.c$c(), this.Clo(), this._$c(!1), this.ITt()
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIItem],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIVerticalLayout],
            [7, UE.UIItem],
            [8, UE.UIScrollViewWithScrollbarComponent],
            [9, UE.UIText]
        ]
    }
    async OnBeforeStartAsync() {
        ModelManager_1.ModelManager.TrapDefenseModel.TalentTreeData.RefreshLineTypeMap(), this.Qyi =
            new PopupCaptionItem_1.PopupCaptionItem, this.Qyi.SetCloseCallBack(() => {
                this.CloseMe()
            }), this.Qyi.SetHelpCallBack(() => {
                var e = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetHelpIdTalentTree();
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e)
            }), this.m8t = new ButtonItem_1.ButtonItem, this.m8t.SetFunction(this.h$c), this.s$c =
            new TrapDefenseTalentTreeDetailPanel_1.TrapDefenseTalentTreeDetailPanel, this.BZa =
            new TrapDefenseTalentLockItem_1.TrapDefenseTalentLockItem, this.u1d =
            new TrapDefenseTalentUnlockItem_1.TrapDefenseTalentUnlockItem, this.Hea = new LevelSequencePlayer_1
            .LevelSequencePlayer(this.RootItem);
        var e = [];
        e.push(this.Qyi.CreateThenShowByActorAsync(this.GetItem(0)
                .GetOwner())), e.push(this.m8t.CreateThenShowByActorAsync(this.GetItem(3)
                .GetOwner())), e.push(this.s$c.CreateThenShowByActorAsync(this.GetItem(1)
                .GetOwner())), e.push(this.BZa.CreateThenShowByActorAsync(this.GetItem(4)
                .GetOwner())), e.push(this.u1d.CreateThenShowByActorAsync(this.GetItem(5)
                .GetOwner())), await Promise.all(e), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9),
                "TrapDefenseTalentNodeUnlock"), this.a$c = new GenericScrollViewNew_1.GenericScrollViewNew(this
                .GetScrollViewWithScrollbar(8), () => new TrapDefenseTalentTreeRowItem_1
                .TrapDefenseTalentTreeRowItem), this.Fhd = new CommonCurrencyItem_1.CommonCurrencyItem,
            await this.Fhd.CreateThenShowByResourceIdAsync("UIItem_CommonCurrencyItem", this.Qyi
            .GetCostContent()), this.Fhd.RefreshAddButtonActive(), this.ITt(), await this.c$c()
    }
    Tick(e) {
        var t;
        this.Qjd && (t = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelTalentTree.SelectedNode) && this
            .Kjd(t) && (this.Qjd = !1, this.u$c(t))
    }
    OnStart() {
        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelTalentTree.AddDelegateOnNodeSelect(this.l$c);
        var e = this.Xjd();
        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelTalentTree.SelectNode(e, !0)
    }
    OnAddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.TrapDefenseTalentTreeUpdate, this.AOe)
    }
    OnRemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.TrapDefenseTalentTreeUpdate, this.AOe)
    }
    OnBeforeDestroy() {
        ModelManager_1.ModelManager.TrapDefenseModel.ViewModelTalentTree.RemoveDelegateOnNodeSelect(this.l$c),
            ModelManager_1.ModelManager.TrapDefenseModel.ViewModelTalentTree.OnViewClose()
    }
    async c$c() {
        var e = ModelManager_1.ModelManager.TrapDefenseModel.TalentTreeData.RowDataList;
        await this.a$c.RefreshByDataAsync(e)
    }
    Clo() {
        var e, t, i, r = ModelManager_1.ModelManager.TrapDefenseModel.ViewModelTalentTree.SelectedNode;
        r ? (e = ModelManager_1.ModelManager.TrapDefenseModel.TalentTreeData.CanNodeUnlock(r), t =
            ModelManager_1.ModelManager.TrapDefenseModel.TalentTreeData.CanNodeAfford(r), this.GetItem(4)
            .SetUIActive(!e && !r.IsUnlock), this.GetItem(5)
            .SetUIActive(r.IsUnlock), i = r.GetCostData(), this.m8t.SetEnableClick(t), this.m8t.SetActive(!r
                .IsUnlock && e), 0 < i.length && this.GetText(2)
            .SetText(i[0].Cost.toString()), (r = this.GetText(2))
            .SetChangeColor(!t, r.changeColor)) : (this.m8t.SetActive(!1), this.GetItem(4)
            .SetUIActive(!1), this.GetItem(5)
            .SetUIActive(!1))
    }
    _$c(e = !0) {
        this.Hea.StopSequenceByKey("Switch"), e && this.Hea.PlayLevelSequenceByName("Switch"), this.s$c
        .Refresh()
    }
    ITt() {
        var e = ConfigManager_1.ConfigManager.TrapDefenseConfig.GetTalentTreeCurrencyItemId(),
            t = ModelManager_1.ModelManager.TrapDefenseModel.TalentTreeData.RemainPoints;
        this.Fhd.RefreshTemp(e, t.toString())
    }
    async u$c(e, t = !1) {
        await TimerSystem_1.TimerSystem.Wait(TimerSystem_1.MIN_TIME);
        var i = (0, puerts_1.$ref)(new UE.Vector2D(this.a$c.ContentItem.RelativeLocation)),
            e = this.a$c.GetItemByKey(Math.max(e.Row - 1, 1));
        this.GetScrollViewWithScrollbar(8)
            .ScrollToTop(i, e, t)
    }
    Xjd() {
        var e = this.OpenParam;
        let t = void 0;
        return e && e.TalentFuncType && (t = ModelManager_1.ModelManager.TrapDefenseModel.TalentTreeData
                .GetDefaultSelectNodeByFuncType(e.TalentFuncType)), t = e && t ? t : ModelManager_1.ModelManager
            .TrapDefenseModel.TalentTreeData.GetDefaultSelectNode()
    }
    Kjd(e) {
        var e = Math.max(e.Row - 1, 1),
            t = this.a$c.GetItemByKey(e);
        return !(!t || !t.IsValid()) && (e <= 1 || t.RelativeLocation.Y < GRID_START_POS)
    }
}
exports.TrapDefenseTalentTreeView = TrapDefenseTalentTreeView;
//# sourceMappingURL=TrapDefenseTalentTreeView.js.map
