"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MotorcycleTaskTabView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../../Manager/ModelManager"),
    UiAsyncTask_1 = require("../../../../Ui/Base/UiAsyncTask"),
    UiTabViewBase_1 = require("../../../../Ui/Base/UiTabViewBase"),
    TabComponent_1 = require("../../../Common/TabComponent/TabComponent"),
    LguiUtil_1 = require("../../../Util/LguiUtil"),
    LoopScrollView_1 = require("../../../Util/ScrollView/LoopScrollView"),
    MotorcycleTaskItem_1 = require("../Item/MotorcycleTaskItem"),
    MotorcycleDevelopDefine_1 = require("../MotorcycleDevelopDefine"),
    MotorcycleTreeTypeTabItem_1 = require("../TabItem/MotorcycleTreeTypeTabItem");
class MotorcycleTaskTabView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.Ivt = void 0, this.Xmf = void 0, this.fmf = 0, this.Ymf = () => {
                new UiAsyncTask_1.UiAsyncTask("TabUpdate", async () => {
                        await this.zmf()
                    })
                    .Run()
            }, this.pqe = e => {
                var t = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetActivatedTreeTypeList(),
                    t = (this.fmf = t[e], ModelManager_1.ModelManager.MotorcycleDevelopModel
                        .UpdateSelectedTreeType(this.fmf), this._Xa(), this.OZs(), ModelManager_1.ModelManager
                        .MotorcycleDevelopModel.RedDotHasNewTechTree(this.fmf));
                t && (ModelManager_1.ModelManager.MotorcycleDevelopModel.UpdateTechTreeNewUnlocked(this.fmf, !
                    1), EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName
                        .MotorDevelopTreeTypeRedDotUpdate))
            }, this.Jmf = (e, t) => new MotorcycleTreeTypeTabItem_1.MotorcycleTreeTypeTabItem, this.ou_ = () =>
            new MotorcycleTaskItem_1.MotorcycleTaskItem, this.kWm = () => {
                ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(MotorcycleDevelopDefine_1
                    .MOTORCYCLE_DEVELOP_HELP_TASK)
            }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UILoopScrollViewComponent],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UIText],
            [4, UE.UIButtonComponent],
            [5, UE.UISprite],
            [6, UE.UIHorizontalLayout],
            [7, UE.UIItem],
            [8, UE.UITexture]
        ], this.BtnBindInfo = [
            [4, this.kWm]
        ]
    }
    OnStart() {
        this.Ivt = new TabComponent_1.TabComponent(this.GetHorizontalLayout(6)
            .RootUIComp, this.Jmf, this.pqe, this.GetItem(7));
        var e = this.GetLoopScrollViewComponent(0),
            t = this.GetItem(1)
            .GetOwner();
        this.Xmf = new LoopScrollView_1.LoopScrollView(e, t, this.ou_, !0)
    }
    OnBeforeShow() {
        this.GetLoopScrollViewComponent(0)
            .Content.GetComponentByClass(UE.UIInturnAnimController.StaticClass())
            ?.Play(), this.fmf = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetSelectedTreeType(), 0 ===
            this.fmf && (this.fmf = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCurTreeType()), this
            .zmf()
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.MotorDevelopTaskUpdate, this.Ymf)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.MotorDevelopTaskUpdate, this.Ymf)
    }
    async zmf() {
        var e, t, i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetActivatedTreeTypeList();
        const r = [];
        i.forEach(e => {
            var t = new MotorcycleTreeTypeTabItem_1.MotorcycleTreeTypeTabItemData;
            t.IsFinish = !1, t.TreeType = e, r.push(t)
        }), await this.Ivt.RefreshTabItemAsync(r);
        for ([e, t] of this.Ivt.GetTabItemMap()) t.BindRedDot("MotorcycleTreeTypeTaskTab", r[e].TreeType);
        let o = 0;
        for (let e = 0; e < r.length; e++)
            if (r[e].TreeType === this.fmf) {
                o = e;
                break
            } this.Ivt.SelectToggleByIndex(o, !0)
    }
    _Xa() {
        const e = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTaskListByTree(this.fmf);
        new UiAsyncTask_1.UiAsyncTask("TaskListUpdate", async () => {
                await this.Xmf.RefreshByDataAsync(e, !1)
            })
            .Run()
    }
    OZs() {
        var e, t, i, r, o = ConfigManager_1.ConfigManager.MotorConfig.GetMotorTechTreeConfig(this.fmf);
        o && (r = (i = ModelManager_1.ModelManager.MotorcycleDevelopModel.GetCostPointByTree(this.fmf) + (e =
                ModelManager_1.ModelManager.MotorcycleDevelopModel.GetFreePointByTree(this.fmf))) / (t =
                ModelManager_1.ModelManager.MotorcycleDevelopModel.GetTotalPointByTree(this.fmf)), o =
            ConfigManager_1.ConfigManager.ItemConfig.GetConfig(o.TpItemId)
            .Icon, this.GetSprite(5)
            .SetFillAmount(r), this.GetText(2)
            .SetText(i + "/" + t), this.SetTextureByPath(o, this.GetTexture(8)), LguiUtil_1.LguiUtil
            .SetLocalTextNew(this.GetText(3), "MotorBike_TechCube_CurrentAvailable", e))
    }
    GetGuideUiItemAndUiItemForShowEx(e) {
        var t, i;
        if (0 !== e.length) return "Tab" === (t = e[0]) ? (i = Number(e[1]), (i = (this.Ivt?.GetTabItemByIndex(
                i))
            ?.GetRootItem()) ? [i, i] : void 0) : t.includes("Reward") && (i = Number(e[1]), e = (t =
                this.Xmf?.UnsafeGetGridProxy(i))
            ?.GetBtnGet(), i = t?.GetNavigationItem(), t) ? [e, i] : void 0
    }
}
exports.MotorcycleTaskTabView = MotorcycleTaskTabView;
//# sourceMappingURL=MotorcycleTaskTabView.js.map
