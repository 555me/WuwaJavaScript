"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomManageSettingTitleItem = void 0;
const UE = require("ue"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiAsyncTask_1 = require("../../../Ui/Base/UiAsyncTask"),
    UiManager_1 = require("../../../Ui/UiManager"),
    GridProxyAbstract_1 = require("../../Util/Grid/GridProxyAbstract"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    InventoryDefine_1 = require("../InventoryDefine"),
    PhantomManageSettingGrid_1 = require("./PhantomManageSettingGrid");
class PhantomManageSettingTitleItem extends GridProxyAbstract_1.GridProxyAbstract {
        constructor() {
            super(...arguments), this.Pe = void 0, this.Gqu = 1, this.s4e = void 0, this.fTu = t => {
                2 !== t && 3 !== t && 4 !== t || this.RefreshByViewModelAsync()
            }, this.hJs = (t, e) => {
                1 === this.Gqu ? PhantomManageSettingTitleItem.ViewModel.SetEditDataById(t.RuleId, t.Value, e) :
                    e ? (e = this.RB_(t), UiManager_1.UiManager.OpenView("PhantomManageConfigSelectView", e)) :
                    PhantomManageSettingTitleItem.ViewModel.SetEditDataById(t.RuleId, t.Value, !1)
            }, this.Hqu = t => {
                for (var [e, i] of t) PhantomManageSettingTitleItem.ViewModel.SetEditDataByIdList(e, i)
            }
        }
        OnRegisterComponent() {
            this.ComponentRegisterInfos = [
                [0, UE.UIText],
                [1, UE.UIVerticalLayout]
            ]
        }
        OnStart() {
            PhantomManageSettingTitleItem.ViewModel.Bind(this.fTu)
        }
        OnBeforeDestroy() {
            PhantomManageSettingTitleItem.ViewModel.UnBind(this.fTu)
        }
        async RefreshAsync(t, e, i) {
            this.Pe = t, this.$qu(), await this.RefreshByViewModelAsync()
        }
        async RefreshByViewModelAsync() {
            this.s4e || await this.Wqu(this.Pe.FilterRuleId);
            var t = this.Qqu();
            await this.s4e.RefreshAsync(t)
        }
        Refresh(t, e, i) {
            var a = new UiAsyncTask_1.UiAsyncTask("RefreshAsync", async () => {
                await this.RefreshAsync(t, e, i)
            });
            this.RunAsyncTask(a)
        }
        $qu() {
            var t = ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(this.Pe.FilterRuleId);
            LguiUtil_1.LguiUtil.SetLocalTextNew(this.GetText(0), t.Title)
        }
        RefreshByView() {
            this.RefreshByViewModelAsync()
        }
        GetKey(t, e) {
            return t.FilterRuleId
        }
        async Wqu(t) {
            var e = ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(t)
                .FilterType,
                e = (this.Gqu = InventoryDefine_1.recFilterRuleToGirdType[e], 1 === this.Gqu ?
                    "UiItem_Inventory_EchoSetGroup02_Prefab" : "UiItem_Inventory_EchoSetGroup04_Prefab"),
                t = (this.s4e = new PhantomManageSettingGrid_1.SettingGridLayout(t, this.Gqu), this.s4e
                    .CallbackOnClicked = this.hJs, this.GetVerticalLayout(1));
            await this.s4e.CreateThenShowByResourceIdAsync(e, t.GetRootComponent())
        }
        RB_(t) {
            var e = PhantomManageSettingTitleItem.ViewModel.GetEditDataByRuleId(t.RuleId);
            return {
                GridType: ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(this.Pe.FilterId)
                    .GridType,
                FilterId: this.Pe.FilterId,
                RuleIdList: [t.RuleId],
                ValueMap: e,
                CallbackConfirm: this.Hqu
            }
        }
        Qqu() {
            var t = this.Pe.FilterRuleId,
                e = PhantomManageSettingTitleItem.ViewModel.GetSelectConfig(),
                i = ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(t),
                a = i.IdList,
                n = PhantomManageSettingTitleItem.ViewModel.GetEditState();
            let r = [];
            var s = PhantomManageSettingTitleItem.ViewModel.GetEditDataByRuleId(t),
                s = 0 === (r = s && n ? s.get(t) : e.GetValueListByRuleId(t))
                .length,
                e = i.FilterType,
                i = InventoryDefine_1.recFilterRuleToGirdType[e],
                h = [];
            h.push({
                IsFirst: !0,
                IsEmpty: !n && s,
                IsAdd: 2 === i && n,
                IsSelect: !1,
                IsEditing: n,
                RuleId: t,
                Value: 0
            });
            for (const g of a) {
                var o = {
                    IsFirst: !1,
                    IsEmpty: !1,
                    IsAdd: !1,
                    IsSelect: r.includes(g),
                    IsEditing: n,
                    RuleId: t,
                    Value: g
                };
                h.push(o)
            }
            return h
        }
    }(exports.PhantomManageSettingTitleItem = PhantomManageSettingTitleItem)
    .ViewModel = void 0;
//# sourceMappingURL=PhantomManageSettingTitleItem.js.map
