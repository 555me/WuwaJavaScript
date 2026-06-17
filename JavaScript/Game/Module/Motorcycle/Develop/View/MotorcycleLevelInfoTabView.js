"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleLevelInfoTabView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem"),
    StringUtils_1 = require("../../../../../Core/Utils/StringUtils"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../../Ui/UiManager"),
    NoCircleAttachView_1 = require("../../../AutoAttach/NoCircleAttachView"),
    ButtonItem_1 = require("../../../Common/Button/ButtonItem"),
    LongPressButtonItem_1 = require("../../../Common/Button/LongPressButtonItem"),
    CommonItemSmallItemGrid_1 = require("../../../Common/ItemGrid/CommonItemSmallItemGrid"),
    LevelSequencePlayer_1 = require("../../../Common/LevelSequencePlayer"),
    GenericLayout_1 = require("../../../Util/Layout/GenericLayout"),
    MotorcycleLevelActiveTreeItem_1 = require("../Item/MotorcycleLevelActiveTreeItem"),
    MotorcycleLevelAttachItem_1 = require("../Item/MotorcycleLevelAttachItem"),
    MotorcycleLevelAttrItem_1 = require("../Item/MotorcycleLevelAttrItem"),
    SHOW_GAP = 40;
class MotorcycleLevelInfoTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.Wnu = void 0, this.R0m = void 0, this.s4e = void 0, this.xmf = void 0, this
            .scc = void 0, this.acc = void 0, this.AXf = void 0, this.Hea = void 0, this.Bmf = [], this.Sgg =
            void 0, this.qVl = -1, this.UQ = 1, this.DXf = !1, this.Hhg = () => {
                var e;
                this.Wnu && (e = this.Wnu.FindNearestMiddleItem()) && (e = e.GetCurrentPosition(), this
                    .GetSprite(1)
                    .SetAnchorOffsetX(-e))
            }, this.kmf = e => {
                this.Mgg(), this.DXf = !0, this.Wnu.AttachToIndex(e.GetCurrentShowItemIndex())
            }, this.Omf = e => {
                this.qVl = e.GetCurrentShowItemIndex() + 1, this.d8f()
            }, this.RHl = e => !this.Wnu.MovingState() && e?.Level !== this.qVl, this.Egg = () => void 0 ===
            this.Sgg, this.Gmf = (e, t, i) => {
                var s = new MotorcycleLevelAttachItem_1.MotorcycleLevelAttachItem;
                return s.CreateByActorAsync(e), s.OnClickAttachItem = this.kmf, s.OnSelectAttachItem = this.Omf,
                    s.CheckToggleCanClick = this.RHl, s.GetSelectAnimEnable = this.Egg, s
            }, this.W2e = () => {
                var e = new CommonItemSmallItemGrid_1.CommonItemSmallItemGrid;
                return e.ShowReceivedCallBack = this.tmu, e
            }, this.OWe = () => new MotorcycleLevelAttrItem_1.MotorcycleLevelAttrItem, this.Fmf = () => {
                var e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurLevel();
                this.qVl = e, this.B8g(), this.qmf()
            }, this.kWm = () => {
                var e = [];
                for (const r of ConfigManager_1.ConfigManager.MotorConfig.GetAllMotorLevelHintList()) {
                    var t, i, s = {
                        ConditionId: -1,
                        ConditionTextId: r.Title,
                        IsFinished: !1,
                        AccessId: r.AccessId,
                        AccessType: r.Type,
                        RecommendQuestId: 0
                    };
                    1 === r.Type && (t = this.oPf(r.JumpTaskList), i = 3 === ModelManager_1.ModelManager
                        .QuestNewModel.GetQuestState(t), s.RecommendQuestId = t, s.IsFinished = i), e.push(
                        s)
                }
                UiManager_1.UiManager.OpenView("MotorcycleConditionView", e)
            }, this.qWm = () => {
                this.Mgg(), this.DXf = !0, this.Wnu.AttachToNextItem(-1)
            }, this.OWm = () => {
                this.Mgg(), this.DXf = !0, this.Wnu.AttachToNextItem(1)
            }, this.hcc = () => {
                this.Mgg(), this.DXf = !0, this.Wnu.AttachToNextItem(-1)
            }, this._o = () => {
                this.Mgg(), this.DXf = !0, this.Wnu.AttachToNextItem(1)
            }, this.Nmf = () => {
                var e = this.Vmf(!1);
                UiManager_1.UiManager.OpenView("MotorcycleLevelAttrDetailView", e)
            }, this.FWm = () => {
                var e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetAllPreviewReward();
                UiManager_1.UiManager.OpenView("MotorcycleRewardPreviewView", e)
            }, this.Hmf = () => {
                ControllerHolder_1.ControllerHolder.MotorcycleDevelopController.RequestMotorLevelOneKeyReward()
            }, this.tmu = e => {
                var t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurRewardedMaxLv();
                return this.qVl <= t
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UISprite],
            [2, UE.UIItem],
            [3, UE.UIItem],
            [4, UE.UIText],
            [5, UE.UIButtonComponent],
            [6, UE.UIButtonComponent],
            [7, UE.UIButtonComponent],
            [8, UE.UIVerticalLayout],
            [9, UE.UIItem],
            [10, UE.UIButtonComponent],
            [11, UE.UIButtonComponent],
            [12, UE.UIHorizontalLayout],
            [13, UE.UIItem],
            [14, UE.UIButtonComponent],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [21, UE.UIItem]
        ], this.BtnBindInfo = [
            [5, this.kWm],
            [6, this.qWm],
            [7, this.OWm],
            [10, this.Nmf],
            [11, this.FWm]
        ]
    }
    async OnBeforeStartAsync() {
        this.Hea = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem), this.scc =
            new LongPressButtonItem_1.LongPressButtonItem(this.GetButton(7), 1, this._o), this.acc =
            new LongPressButtonItem_1.LongPressButtonItem(this.GetButton(6), 1, this.hcc), this.AXf =
            new ButtonItem_1.ButtonItem, this.scc.ShouldPlayLongPressSound = !0, this.acc
            .ShouldPlayLongPressSound = !0, this.Wnu = new NoCircleAttachView_1.NoCircleAttachView(this.GetItem(
                    2)
                .GetOwner(), !0), this.Wnu.SetMoveItemsCallback(this.Hhg), this.GetItem(3)
            .SetUIActive(!1), this.Wnu.CreateItems(this.GetItem(3)
                .GetOwner(), SHOW_GAP, this.Gmf, 0), this.s4e = new GenericLayout_1.GenericLayout(this
                .GetHorizontalLayout(12), this.W2e), this.R0m = new GenericLayout_1.GenericLayout(this
                .GetVerticalLayout(8), this.OWe, this.GetItem(9)
                .GetOwner()), this.xmf = new MotorcycleLevelActiveTreeItem_1.MotorcycleLevelActiveTreeItem,
            await Promise.all([this.AXf.CreateThenShowByActorAsync(this.GetButton(14)
                .GetOwner()), this.xmf.CreateThenShowByActorAsync(this.GetItem(17)
                .GetOwner())]), this.jmf();
        const t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurLevel();
        var e = this.Bmf.findIndex(e => e.Level === t);
        this.Wnu.ReloadView(this.Bmf.length, this.Bmf, e), this.AXf.SetFunction(this.Hmf), this.qVl = t
    }
    OnBeforeShow() {
        this.B8g(), ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateSelectedTreeType(0)
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDevelopInfoUpdate, this.Fmf)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDevelopInfoUpdate, this.Fmf)
    }
    jmf() {
        var e = ConfigManager_1.ConfigManager.MotorConfig.GetAllMotorLevelList(),
            t = (this.UQ = e.length, ModelManager_1.ModelManager.MotorcycleDevelopModel.GetNextLevelExp());
        for (const s of e) {
            var i = {
                Level: s.Level,
                Exp: t
            };
            this.Bmf.push(i)
        }
    }
    Igg() {
        this.Sgg && (TimerSystem_1.TimerSystem.Remove(this.Sgg), this.Sgg = void 0)
    }
    Mgg() {
        this.Wnu?.GetItems() && (this.Igg(), this.Sgg = TimerSystem_1.TimerSystem.Delay(() => {
            var e = this.Wnu?.GetItemByShowIndex(this.qVl - 1);
            e && e instanceof MotorcycleLevelAttachItem_1.MotorcycleLevelAttachItem && e
                .GetSelectedState() && e.PlaySelectTween(), this.Igg()
        }, 420))
    }
    d8f() {
        new UiAsyncTask_1.UiAsyncTask("RefreshSkillInfo", async () => {
                await this.qmf(), this.DXf && (this.Hea.StopSequenceByKey("Change"), this.Hea
                    .PlayLevelSequenceByName("Change"))
            })
            .Run()
    }
    async qmf() {
        this.$mf(), this.Qmf(), await Promise.all([this.m8f(), this.f8f()])
    }
    Vmf(e) {
        var t = [];
        for (const r of ConfigManager_1.ConfigManager.MotorConfig.GetAllMotorAttrList()) e && 1 === r
            .ShowMain && t.push(r), e && r.SpecialLevelShow === this.qVl && t.push(r), e || 1 !== r
            .ShowProperty || t.push(r);
        t.sort(e ? (e, t) => e.SpecialLevelShow !== t.SpecialLevelShow ? e.SpecialLevelShow - t
            .SpecialLevelShow : e.ShowMainOrder - t.ShowMainOrder : (e, t) => e.ShowDetailOrder - t
            .ShowDetailOrder);
        var i = [];
        for (let e = 0; e < t.length; e++) {
            var s = t[e],
                s = {
                    AttrId: s.Id,
                    Level: this.qVl,
                    IsShowBg: (e + 1) % 2 != 0,
                    IsSpecial: this.qVl === s.SpecialLevelShow
                };
            i.push(s)
        }
        return i
    }
    B8g() {
        this.xmf.SetUiActive(0 !== ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType()), this
            .xmf.Refresh()
    }
    $mf() {
        var e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurLevel(),
            t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurExp(),
            i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetNextLevelExp(),
            t = StringUtils_1.StringUtils.Format("<color=#ece5d8>{0}/</color><color=#adadad>{1}</color>", t
                .toString(), i.toString());
        this.GetText(4)
            .SetText(t), this.GetItem(21)
            .SetUIActive(ModelManager_1.ModelManager.MotorcycleDevelopModel.IsDailyExpToLimit()), this
            .GetButton(6)
            .RootUIComp.SetUIActive(1 < this.qVl), this.GetButton(7)
            .RootUIComp.SetUIActive(this.qVl < this.UQ), e === this.UQ && this.GetText(4)
            .SetText("--/--")
    }
    async m8f() {
        var e = this.Vmf(!0);
        await this.R0m.RefreshByDataAsync(e)
    }
    async f8f() {
        var e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetPreviewRewardByLevel(this.qVl);
        await this.s4e.RefreshByDataAsync(e)
    }
    Qmf() {
        var e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurLevel(),
            t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurRewardedMaxLv(),
            i = this.qVl > e,
            t = this.qVl <= t,
            e = this.qVl <= e && !t;
        this.GetItem(15)
            .SetUIActive(i), this.GetItem(16)
            .SetUIActive(t), this.AXf.SetActive(e), this.AXf.SetRedDotVisible(e)
    }
    oPf(t) {
        for (let e = t.length - 1; 0 <= e; --e) {
            var i = t[e],
                s = ModelManager_1.ModelManager.QuestNewModel.GetQuest(i),
                r = ModelManager_1.ModelManager.QuestNewModel.GetQuestState(i),
                r = 2 === r || 1 === r;
            if (s && s.CanShowInUiPanel() && r) return i
        }
        return t[0]
    }
}
exports.MotorcycleLevelInfoTabView = MotorcycleLevelInfoTabView;
//# sourceMappingURL=MotorcycleLevelInfoTabView.js.map
