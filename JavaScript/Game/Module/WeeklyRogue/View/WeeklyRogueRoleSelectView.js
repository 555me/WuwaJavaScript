"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeeklyRogueRoleSelectView = void 0;
const UE = require("ue"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    PopupCaptionItem_1 = require("../../../Ui/Common/PopupCaptionItem"),
    UiLayer_1 = require("../../../Ui/UiLayer"),
    UiManager_1 = require("../../../Ui/UiManager"),
    ButtonItem_1 = require("../../Common/Button/ButtonItem"),
    FilterSortEntrance_1 = require("../../Common/FilterSort/FilterSortEntrance"),
    EditFormationDefine_1 = require("../../EditFormation/EditFormationDefine"),
    ItemDefines_1 = require("../../Item/Data/ItemDefines"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    DynScrollView_1 = require("../../Util/ScrollView/DynScrollView"),
    WeeklyRogueRoleDynamicContainer_1 = require("../Components/WeeklyRogueRoleDynamicContainer"),
    WeeklyRogueRoleDynamicItem_1 = require("../Components/WeeklyRogueRoleDynamicItem"),
    WeeklyRogueRolePosItem_1 = require("../Components/WeeklyRogueRolePosItem"),
    WeeklyRogueController_1 = require("../WeeklyRogueController"),
    WeeklyRoguePreviewRoleData_1 = require("../WeeklyRoguePreviewRoleData");
class WeeklyRogueRoleSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.lqe = void 0, this.DLu = void 0, this.BLu = void 0, this.DynamicRoleGroupLayout = void 0, this.ZGu = void 0, this.adi = void 0, this.Vlo = [], this.NLu = void 0, this.p5t = () => {
            var e = this.VLu();
            0 === e.length ? ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsById("NoRole") : (ModelManager_1.ModelManager.WeeklyRogueModel.SelectRoleIdList = e, UiLayer_1.UiLayer.SetShowMaskLayer("WeeklyRogueRoleSelectView.RogueWeeklyArtifactSelectStart", !0), WeeklyRogueController_1.WeeklyRogueController.Instance.RogueWeeklyArtifactSelectStartRequest().finally(() => {
                UiLayer_1.UiLayer.SetShowMaskLayer("WeeklyRogueRoleSelectView.RogueWeeklyArtifactSelectStart", !1)
            }))
        }, this.jLu = () => {
            if (this.NLu) {
                var t = this.NLu.IsTrialRole(),
                    i = this.NLu.GetDataId();
                const o = this.VLu();
                let e = [i];
                i = {
                    AgentType: 0,
                    SelectRoleId: i,
                    RoleIdList: e = t ? e : o.concat(this.Vlo.filter(e => !e.IsTrialRole() && !o.includes(e.GetDataId())).map(e => e.GetDataId())),
                    TeamPositionType: 2
                };
                ControllerHolder_1.ControllerHolder.RoleController.OpenRoleMainViewByParam(i), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.CloseView, this.$Ge), ModelManager_1.ModelManager.RoleModel.StartRecordRoleSkillBranchChangeRequest()
            } else ControllerHolder_1.ControllerHolder.ScrollingTipsController.ShowTipsByTextId("CharacterDetailsTip")
        }, this.$Ge = e => {
            if ("RoleRootView" === e) {
                EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Ge);
                e = ModelManager_1.ModelManager.RoleModel.StopRecordRoleSkillBranchChangeRequest();
                if (!(e.length <= 0)) {
                    for (const t of e) this.DynamicRoleGroupLayout?.GetScrollItemItems().forEach(e => {
                        e.RefreshRoleByRoleId(t)
                    });
                    this.rFu()
                }
            }
        }, this.oV_ = () => {
            UiManager_1.UiManager.OpenView("WeeklyRogueRewardPreviewView", void 0, (e, t) => {
                e && UiManager_1.UiManager.IsViewShow("WeeklyRogueActivityView") && UiManager_1.UiManager.GetViewByName("WeeklyRogueActivityView")?.AddChildViewById(t)
            })
        }, this.SY_ = () => {
            var e = ModelManager_1.ModelManager.WeeklyRogueModel?.ActivityDataNew?.GetCycleConfig();
            ControllerHolder_1.ControllerHolder.HelpController.OpenHelpById(e.HelpId)
        }, this.Hlo = e => {
            var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap,
                i = new Array;
            for (let e = 1; e <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++) t.has(e) && i.push(t.get(e));
            for (const o of e) i.includes(o) || i.push(o);
            this.DynamicRoleGroupLayout.RefreshByData(this.eFu(i))
        }, this.tFu = () => {
            var e = new WeeklyRogueRoleDynamicContainer_1.WeeklyRogueRoleDynamicContainer;
            return e.RefreshRole = this.iFu, e
        }, this.iFu = e => {
            this.NLu = e, this.rFu()
        }, this.oFu = () => {
            var e = new WeeklyRogueRolePosItem_1.WeeklyRogueRolePosItem;
            return e.OnBtnClickFunc = this.nFu, e
        }, this.nFu = e => {
            if (e) {
                var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap,
                    i = ModelManager_1.ModelManager.RoleSelectModel.SelectedRoleSet;
                for (const o of t)
                    if (o[1] === e) {
                        t.delete(o[0]), i.delete(e.GetDataId());
                        break
                    } this.DynamicRoleGroupLayout.GetScrollItemItems().forEach(e => {
                    e.Refresh()
                }), this.rFu()
            }
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIDynScrollViewComponent],
            [2, UE.UIItem],
            [3, UE.UIText],
            [4, UE.UIItem],
            [5, UE.UIText],
            [6, UE.UITexture],
            [7, UE.UIText],
            [8, UE.UIButtonComponent],
            [9, UE.UIText],
            [10, UE.UIHorizontalLayout],
            [11, UE.UIItem],
            [12, UE.UIItem],
            [13, UE.UISprite],
            [14, UE.UIText],
            [15, UE.UIItem],
            [16, UE.UIItem],
            [17, UE.UIItem],
            [18, UE.UIText]
        ], this.BtnBindInfo = [
            [8, this.oV_]
        ]
    }
    async OnBeforeStartAsync() {
        var e = [];
        this.lqe = new PopupCaptionItem_1.PopupCaptionItem, this.lqe.SetCloseCallBack(() => {
            this.CloseMe()
        }), this.lqe.SetHelpCallBack(this.SY_), e.push(this.lqe.CreateThenShowByActorAsync(this.GetItem(0).GetOwner())), this.DLu = new ButtonItem_1.ButtonItem, e.push(this.DLu.CreateThenShowByActorAsync(this.GetItem(16).GetOwner())), this.DLu.SetFunction(this.p5t), this.BLu = new ButtonItem_1.ButtonItem, e.push(this.BLu.CreateThenShowByActorAsync(this.GetItem(15).GetOwner())), this.BLu.SetFunction(this.jLu), this.adi = new FilterSortEntrance_1.FilterSortEntrance(this.GetItem(17), this.Hlo), e.push(this.sFu()), this.ZGu = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(10), this.oFu), this.rFu(), await Promise.all(e), await this.lqe.SetCurrencyItemList([ItemDefines_1.EItemId.Power]), this.lqe.SetCurrencyItemBtnFunction(ItemDefines_1.EItemId.Power, () => {
            ControllerHolder_1.ControllerHolder.PowerController.OpenPowerView()
        }), this.lqe.SetHelpBtnActive(!0)
    }
    OnStart() {
        var e = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityDataNew,
            t = e.GetCycleConfig(),
            i = e.FreeCount,
            o = e.FreeCountMax;
        0 < i ? (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18), "Text_WeeklyRogue_FreeTime_Select", i, o), this.GetText(7).SetText("0")) : (LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(18), "PrefabTextItem_2775660132_Text"), this.GetText(7).SetText(e.GetCycleBlackFlowerCost().toString())), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(9), t.BuffDesc, ...t.BuffDescParam), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(5), "WeRougeFormationMonsterLevel", e.GetLvInfo()), this.SetItemIcon(this.GetTexture(6), ItemDefines_1.EItemId.Power), this.adi.UpdateData(39, this.Vlo)
    }
    OnBeforeDestroy() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.CloseView, this.$Ge), ModelManager_1.ModelManager.WeeklyRogueModel.SelectRoleIdList.length = 0, this.adi?.Destroy(), this.adi = void 0
    }
    async sFu() {
        ModelManager_1.ModelManager.RoleSelectModel.ClearData(), this.Vlo = ModelManager_1.ModelManager.RoleModel.GetRoleList();
        for (const e of ModelManager_1.ModelManager.WeeklyRogueModel.GetAllRecommendRole()) void 0 !== ModelManager_1.ModelManager.RoleModel.GetRoleDataById(e) || this.Vlo.push(new WeeklyRoguePreviewRoleData_1.WeeklyRoguePreviewRoleData(e));
        this.DynamicRoleGroupLayout = new DynScrollView_1.DynamicScrollView(this.GetUIDynScrollViewComponent(1), this.GetItem(2), new WeeklyRogueRoleDynamicItem_1.WeeklyRogueRoleDynamicItem, this.tFu), await this.DynamicRoleGroupLayout.Init(), this.DynamicRoleGroupLayout.RefreshByData(this.eFu(this.Vlo))
    }
    eFu(e = this.Vlo) {
        var t = [],
            i = this.aFu(e, !0),
            o = 0 === i.length,
            r = {
                TitleId: "WeRougeFormationRecommendedRole",
                IsUp: !0,
                ScoreRate: ModelManager_1.ModelManager.WeeklyRogueModel.ActivityDataNew?.GetScoreRate(),
                IsEmpty: 0 === i.length
            },
            r = (t.push({
                IsTitleType: !0,
                TitleInfo: r
            }), o || t.push({
                IsTitleType: !1,
                DataList: i
            }), this.aFu(e, !1)),
            o = 0 === r.length;
        return t.push({
            IsTitleType: !0,
            TitleInfo: {
                TitleId: "WeRougeFormationOtherRole",
                IsUp: !1,
                IsEmpty: o
            }
        }), o || t.push({
            IsTitleType: !1,
            DataList: r
        }), t
    }
    aFu(e, t) {
        var i = new Array;
        for (const o of e) t === ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsRecommendRole(o.GetDataId()) && i.push(o);
        return i.sort((e, t) => {
            return (e.IsTrialRole() ? 1 : 0) - (t.IsTrialRole() ? 1 : 0)
        })
    }
    VLu() {
        var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap,
            i = new Array;
        for (let e = 1; e <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++) {
            var o = t.get(e);
            o && (o = o.GetDataId(), i.push(o))
        }
        return i
    }
    rFu() {
        var t = ModelManager_1.ModelManager.RoleSelectModel.RoleIndexMap;
        let i = !1;
        var o = new Array;
        for (let e = 1; e <= EditFormationDefine_1.EDITE_FORAMTION_MAX_NUM; e++) {
            var r = {};
            t.has(e) && (r.Data = t.get(e), r.IsRecommend = ModelManager_1.ModelManager.WeeklyRogueModel.CheckIsRecommendRole(r.Data.GetDataId()), !i) && r.IsRecommend && (i = !0), o.push(r)
        }
        this.ZGu.RefreshByData(o), this.hFu(i)
    }
    hFu(e) {
        var t, i, o = ModelManager_1.ModelManager.WeeklyRogueModel.ActivityDataNew;
        o && (t = o.GetCycleConfig()) && (o = o.GetScoreRate(), t = e ? t.MaxScore : t.BaseScore, this.GetItem(12).SetUIActive(!0), (i = this.GetSprite(13)).SetChangeColor(e, i.changeColor), LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(14), "WeRougeFormationIntegralMultiplier", o), (i = this.GetText(3)).SetText(t.toString()), i.SetChangeColor(e, i.changeColor), this.GetItem(4).SetUIActive(e))
    }
}
exports.WeeklyRogueRoleSelectView = WeeklyRogueRoleSelectView;
//# sourceMappingURL=WeeklyRogueRoleSelectView.js.map