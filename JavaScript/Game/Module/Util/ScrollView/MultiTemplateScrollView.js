"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.MultiTemplateScrollView = exports.MultiTemplateScrollViewRefreshContext = void 0;
const UE = require("ue"),
    Log_1 = require("../../../../Core/Common/Log");
class MultiTemplateScrollViewRefreshContext {
    constructor(e) {
        this.DataList = e, this.KeepContentPosition = !1, this.ScrollToGridIndex = -1, this.PlayGridAnim = !1, this
            .GridAnimName = ""
    }
}
exports.MultiTemplateScrollViewRefreshContext = MultiTemplateScrollViewRefreshContext;
class MultiTemplateScrollView {
    constructor(e) {
        this.ScrollView = e, this.DataList = [], this.uyf = new Map, this.gZf = void 0, this.LSi = (e, t) => {
                var i, l;
                t && t.IsValid() ? e < 0 || e >= this.DataList.length ? Log_1.Log.CheckError() && Log_1.Log.Error(
                        "MultiTemplateScrollView", 43, "[MultiTemplateScrollView] [OnItemCreate] 无效的gridIndex", [
                            "gridIndex", e
                        ]) : (i = t.GetUIItem()) && i.IsValid() ? this.uyf.get(i) ? Log_1.Log.CheckError() && Log_1
                    .Log.Error("MultiTemplateScrollView", 43,
                        "[MultiTemplateScrollView] [OnItemCreate] 重复触发Proxy的创建", ["gridIndex", e]) : ((l = this
                            .DataList[e].CreateProxy())
                        .GridIndex = e, l.CreateThenShowByActor(t), this.uyf.set(i, l)) : Log_1.Log.CheckError() &&
                    Log_1.Log.Error("MultiTemplateScrollView", 43,
                        "[MultiTemplateScrollView] [OnItemCreate] 无效的item", ["gridIndex", e]) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("MultiTemplateScrollView", 43,
                        "[MultiTemplateScrollView] [OnItemCreate] 无效的Actor", ["gridIndex", e])
            }, this.f7i = (e, t) => {
                var i;
                t && t.IsValid() ? (t = t.GetUIItem()) && t.IsValid() ? (t = this.uyf.get(t)) ? (i = this.DataList[
                        e], t.GridIndex = e, t.Refresh(i.Data)) : Log_1.Log.CheckError() && Log_1.Log.Error(
                        "MultiTemplateScrollView", 43, "[MultiTemplateScrollView] [OnItemRefresh] proxy未创建", [
                            "gridIndex", e
                        ]) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateScrollView", 43,
                        "[MultiTemplateScrollView] [OnItemRefresh] 无效的item", ["gridIndex", e]) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("MultiTemplateScrollView", 43,
                        "[MultiTemplateScrollView] [OnItemRefresh] 无效的Actor", ["gridIndex", e])
            }, this.rNo = (e, t) => {
                t && t.IsValid() ? (t = t.GetUIItem()) && t.IsValid() ? (t = this.uyf.get(t)) ? (t.GridIndex = e, t
                        .Clear()) : Log_1.Log.CheckError() && Log_1.Log.Error("MultiTemplateScrollView", 43,
                        "[MultiTemplateScrollView] [OnItemClear] proxy未创建", ["gridIndex", e]) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("MultiTemplateScrollView", 43,
                        "[MultiTemplateScrollView] [OnItemClear] 无效的item", ["gridIndex", e]) : Log_1.Log
                    .CheckError() && Log_1.Log.Error("MultiTemplateScrollView", 43,
                        "[MultiTemplateScrollView] [OnItemClear] 无效的Actor", ["gridIndex", e])
            }, this.ScrollView.OnItemCreate.Bind(this.LSi), this.ScrollView.OnItemRefresh.Bind(this.f7i), this
            .ScrollView.OnItemClear.Bind(this.rNo);
        e = this.ScrollView.Content;
        e && e.IsValid() && (this.gZf = e.GetComponentByClass(UE.UIInturnAnimController.StaticClass()))
    }
    RefreshByData(e) {
        var t = Array.from(e.DataList),
            i = (this.DataList = t, UE.NewArray(UE.BuiltinInt));
        for (const l of t) i.Add(l.GetTemplateIndex());
        this.ScrollView.RefreshByData(i, e.KeepContentPosition, e.ScrollToGridIndex), e.PlayGridAnim && this
            .PlayGridAnim(e.GridAnimName)
    }
    GetProxyByGridIndex(e) {
        e = this.ScrollView.GetGridItem(e);
        if (e && e.IsValid()) return this.uyf.get(e)
    }
    RefreshProxyDirectly(e) {
        var t = this.GetProxyByGridIndex(e);
        return !!t && (t.Refresh(this.DataList[e].Data), !0)
    }
    RefreshProxyByData(e, t) {
        var i = this.GetProxyByGridIndex(e);
        return !!i && (this.DataList[e] = t, i.Refresh(t.Data), !0)
    }
    PlayGridAnim(e) {
        this.gZf && this.gZf.Play(e, -1, !0)
    }
}
exports.MultiTemplateScrollView = MultiTemplateScrollView;
//# sourceMappingURL=MultiTemplateScrollView.js.map
