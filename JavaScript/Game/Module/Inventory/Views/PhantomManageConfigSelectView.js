"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.PhantomManageConfigSelectView = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log"),
    ConfigManager_1 = require("../../../Manager/ConfigManager"),
    UiViewBase_1 = require("../../../Ui/Base/UiViewBase"),
    GenericScrollViewNew_1 = require("../../Util/ScrollView/GenericScrollViewNew"),
    PhantomManageConfigSelectGroup_1 = require("./PhantomManageConfigSelectGroup");
class PhantomManageConfigSelectView extends UiViewBase_1.UiViewBase {
    constructor() {
        super(...arguments), this.Scroll = void 0, this.C0t = void 0, this.sft = void 0, this.eGu = () => {
            return new PhantomManageConfigSelectGroup_1.SelectGroup
        }, this.tGu = () => {
            for (const e of this.Scroll.GetScrollItemList()) e.ResetSelect()
        }, this.iGu = () => {
            var e = this.rGu();
            this.C0t.CallbackConfirm(e), this.CloseMe()
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIScrollViewWithScrollbarComponent],
            [1, UE.UIButtonComponent],
            [2, UE.UIButtonComponent]
        ], this.BtnBindInfo = [
            [1, this.tGu],
            [2, this.iGu]
        ]
    }
    OnBeforeCreate() {
        this.C0t = this.OpenParam
    }
    async OnCreateAsync() {
        var e = this.C0t.GridType,
            i = ConfigManager_1.ConfigManager.UiResourceConfig.GetResourcePath(e),
            t = await this.LoadPrefabAsync(i, void 0);
        t?.IsValid() ? this.sft = t.GetUIItem() : Log_1.Log.CheckError() && Log_1.Log.Error("Filter", 75,
            "动态加载筛选格子失败", ["GridType", e], ["路径", i])
    }
    OnStart() {
        this.sft.SetUIParent(this.GetScrollViewWithScrollbar(0)
            .ContentUIItem), this.Scroll = new GenericScrollViewNew_1.GenericScrollViewNew(this
            .GetScrollViewWithScrollbar(0), this.eGu, this.sft.GetOwner());
        var e = this.oGu();
        this.Scroll.RefreshByData(e)
    }
    oGu() {
        var e = this.C0t,
            i = e.RuleIdList,
            t = e.FilterId,
            r = ConfigManager_1.ConfigManager.FilterConfig.GetFilterConfig(t)
            .IsSupportSelectAll,
            a = [];
        for (const n of i) {
            var o = ConfigManager_1.ConfigManager.FilterConfig.GetFilterRuleConfig(n),
                s = e.ValueMap.get(n) ?? [],
                o = {
                    FilterId: t,
                    FilterRuleId: n,
                    HasSelectAll: r,
                    NeedChangeColor: o.NeedChangeColor,
                    ValueList: s
                };
            a.push(o)
        }
        return a
    }
    rGu() {
        var e = this.Scroll.GetScrollItemList(),
            i = new Map;
        for (const a of e) {
            var t = a.GetRuleId(),
                r = a.GetSelectValueList();
            i.set(t, r)
        }
        return i
    }
}
exports.PhantomManageConfigSelectView = PhantomManageConfigSelectView;
//# sourceMappingURL=PhantomManageConfigSelectView.js.map
