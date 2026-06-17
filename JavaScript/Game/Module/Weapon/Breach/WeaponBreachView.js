"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.WeaponBreachView = void 0;
const UE = require("ue"),
    TimerSystem_1 = require("../../../../Core/Timer/TimerSystem"),
    EventDefine_1 = require("../../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../../Common/Event/EventSystem"),
    LevelGeneralCommons_1 = require("../../../LevelGamePlay/LevelGeneralCommons"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../../Manager/ControllerHolder"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiTabViewBase_1 = require("../../../Ui/Base/UiTabViewBase"),
    UiManager_1 = require("../../../Ui/UiManager"),
    AttributeItem_1 = require("../../Common/AttributeItem"),
    ConfirmBoxDefine_1 = require("../../ConfirmBox/ConfirmBoxDefine"),
    ItemDefines_1 = require("../../Item/Data/ItemDefines"),
    CostItemGridComponent_1 = require("../../RoleUi/RoleBreach/CostItemGridComponent"),
    StarItem_1 = require("../../RoleUi/View/StarItem"),
    UiSceneManager_1 = require("../../UiComponent/UiSceneManager"),
    UiModelUtil_1 = require("../../UiModel/UiModelUtil"),
    GenericLayout_1 = require("../../Util/Layout/GenericLayout"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    WeaponController_1 = require("../WeaponController");
class WeaponBreachView extends UiTabViewBase_1.UiTabViewBase {
    constructor() {
        super(...arguments), this.AttributeLayout = void 0, this.b1o = void 0, this.StarLayout = void 0, this
            .ROo = 0, this.UOo = void 0, this.DOo = 0, this.N2i = void 0, this.O2i = void 0, this.dmo = void 0,
            this.Rif = void 0, this.AOo = () => {
                var e;
                0 === this.ROo || 1 === this.ROo ? (e = {
                    SelectedItemList: this.Rgm(),
                    ClickConfirm: () => {
                        this.Dgm()
                    },
                    BelongView: "WeaponRootView"
                }, UiManager_1.UiManager.OpenView("SynthesisTipsInfoView", e, (e, t) => {
                    e && UiManager_1.UiManager.GetViewByName("WeaponRootView")
                        ?.AddChildViewById(t)
                })) : this.Dgm()
            }, this.LevelUpLockTipClick = () => {
                var e = new ConfirmBoxDefine_1.ConfirmBoxDataNew(175);
                const t = ModelManager_1.ModelManager.QuestNewModel.GetCurWorldLevelBreakQuest();
                t < 0 ? e.InteractionMap.set(1, !1) : (e.FunctionMap.set(2, () => {
                        UiManager_1.UiManager.OpenView("QuestView", t)
                    }), e.InteractionMap.set(1, !0)), ControllerHolder_1.ControllerHolder.ConfirmBoxController
                    .ShowConfirmBoxNew(e)
            }, this.qdi = () => {
                this.FTt()
            }, this.vke = () => {
                return new StarItem_1.StarItem
            }, this.G1o = () => new AttributeItem_1.AttributeItem
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIText],
            [1, UE.UIText],
            [2, UE.UIHorizontalLayout],
            [3, UE.UIVerticalLayout],
            [4, UE.UIItem],
            [5, UE.UIItem],
            [6, UE.UIText]
        ]
    }
    AddEventListener() {
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi)
    }
    RemoveEventListener() {
        EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnCommonItemCountAnyChange, this.qdi)
    }
    OnStart() {
        this.StarLayout = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2), this.vke), this.b1o =
            new CostItemGridComponent_1.CostItemGridComponent(this.GetItem(4), this.AOo, this
                .LevelUpLockTipClick, "WeaponRootView"), this.b1o.SetMaxItemActive(!1), this.b1o
            .SetButtonItemLocalText("RoleBreakup"), this.AttributeLayout = new GenericLayout_1.GenericLayout(
                this.GetVerticalLayout(3), this.G1o, this.GetItem(5)
                .GetOwner())
    }
    Dgm() {
        this.N2i = UiSceneManager_1.UiSceneManager.GetWeaponObserver(), this.O2i = UiSceneManager_1
            .UiSceneManager.GetWeaponScabbardObserver(), this.dmo = UiSceneManager_1.UiSceneManager
            .GetRoleSystemRoleActor();
        const i = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(this.DOo)
            ?.GetRoleId() ?? 0;
        WeaponController_1.WeaponController.SendPbWeaponBreachRequest(this.DOo, e => {
            var t = this.N2i.Model,
                t = (UiModelUtil_1.UiModelUtil.PlayEffectAtRootComponent(t, "WeaponBreachEffect"),
                    WeaponController_1.WeaponController.PlayWeaponRenderingMaterial(
                        "WeaponBreachMaterialController", this.N2i, this.O2i), ConfigManager_1
                    .ConfigManager.RoleConfig.GetWeaponBreachDaDelayTime());
            TimerSystem_1.GameplayTimerSystem.Delay(() => {
                this.N2i?.Model?.CheckGetComponent(27)
                    ?.RefreshWeaponBreachDa(e, i), this.O2i?.Model?.CheckGetComponent(27)
                    ?.RefreshWeaponBreachDa(e, i), this.dmo?.Model?.CheckGetComponent(19)
                    ?.RefreshWeaponDa()
            }, t)
        })
    }
    Rgm() {
        return this.Rif ?? []
    }
    OnBeforeShow() {
        this.DOo = this.ExtraParams, this.FTt(), this.P5e()
    }
    FTt() {
        var e = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(this.DOo),
            t = e.GetBreachConfig(),
            i = e.GetWeaponConfig(),
            r = ConfigManager_1.ConfigManager.WeaponConfig.GetWeaponBreach(i.BreachId, e.GetBreachLevel() + 1),
            r = (this.GetText(0)
                .SetText(r.LevelLimit.toString()), i.BreachId),
            i = ModelManager_1.ModelManager.WeaponModel.GetWeaponBreachMaxLevel(r),
            n = (this.jxt(e.GetBreachLevel(), i), this.ROo = ModelManager_1.ModelManager.WeaponModel
                .GetWeaponBreachState(this.DOo), 3 === this.ROo ? (r = LevelGeneralCommons_1.LevelGeneralCommons
                    .GetConditionGroupHintText(t.ConditionId), this.b1o.SetButtonItemActive(!1), this.b1o
                    .SetLockItemActive(!0), this.b1o.SetLockLocalText(r ?? "")) : (this.b1o.SetButtonItemActive(
                    !0), this.b1o.SetLockItemActive(!1)), []),
            i = t.Consume;
        if (i)
            for (var [a, o] of i) {
                a = {
                    ItemId: a,
                    IncId: 0,
                    SelectedCount: ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(a),
                    Count: o
                };
                n.push(a)
            }
        r = t.GoldConsume;
        this.Rif = n.map(e => ({
            ...e
        })), 0 < r && this.Rif.push({
            ItemId: ItemDefines_1.EItemId.Gold,
            IncId: 0,
            Count: r,
            SelectedCount: ModelManager_1.ModelManager.InventoryModel.GetItemCountByConfigId(
                ItemDefines_1.EItemId.Gold)
        }), this.b1o.Update(n, ItemDefines_1.EItemId.Gold, r), LguiUtil_1.LguiUtil.SetLocalText(this
            .GetText(1), "RoleBreakUpLevel", e.GetBreachLevel() + 1), this.k1o(), this.wgm()
    }
    wgm() {
        var e;
        2 === this.ROo ? (this.b1o.SetButtonItemLocalText("RoleBreakup"), this.b1o?.SetButtonItemInteractive(!
            0)) : 0 !== this.ROo && 1 !== this.ROo || ((e = ModelManager_1.ModelManager.ComposePopupModel
            .CheckOpenResult(this.Rgm())) ? this.b1o.SetButtonItemLocalTextNew(
            "AutoSynthesis_MaterialReplenishBtn_Text") : this.b1o.SetButtonItemLocalTextNew(
            "AutoSynthesis_MaterialMissingBtn_Text"), this.b1o?.SetButtonItemInteractive(e))
    }
    jxt(t, i) {
        this.StarLayout || (this.StarLayout = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(2),
            this.vke));
        var r = new Array(i);
        for (let e = 0; e < i; ++e) {
            var n = {
                StarOnActive: e < t,
                StarOffActive: e > t,
                StarNextActive: e === t,
                StarLoopActive: e === t,
                PlayLoopSequence: e === t,
                PlayActivateSequence: !1
            };
            r[e] = n
        }
        this.StarLayout.RefreshByData(r)
    }
    k1o() {
        var e = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(this.DOo),
            t = e.GetWeaponConfig(),
            i = (this.UOo = ModelManager_1.ModelManager.WeaponModel.GetWeaponAttributeParamList(t), e
                .GetBreachLevel()),
            r = i + 1,
            n = e.GetLevel(),
            a = [];
        for (const l of this.UOo) {
            var o = l.CurveId,
                s = l.PropId,
                h = s.Value,
                _ = ModelManager_1.ModelManager.WeaponModel.GetCurveValue(o, h, n, i);
            let e = 0;
            i < r && (e = ModelManager_1.ModelManager.WeaponModel.GetCurveValue(o, h, n, r));
            o = {
                Id: s.Id,
                IsRatio: s.IsRatio,
                CurValue: _,
                BgActive: !0,
                ShowNext: e > _,
                NextValue: e
            };
            a.push(o)
        }
        this.AttributeLayout.RefreshByData(a)
    }
    P5e() {
        var e = ModelManager_1.ModelManager.WeaponModel.GetWeaponDataByIncId(this.DOo)
            .GetWeaponConfig(),
            t = e.WeaponName,
            e = ConfigManager_1.ConfigManager.ItemConfig.GetQualityConfig(e.QualityId),
            e = UE.Color.FromHex(e.DropColor);
        this.GetText(6)
            .SetColor(e), this.GetText(6)
            .ShowTextNew(t)
    }
    OnBeforeDestroy() {
        this.b1o.Destroy()
    }
}
exports.WeaponBreachView = WeaponBreachView;
//# sourceMappingURL=WeaponBreachView.js.map
