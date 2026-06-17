"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.TouchUiEditProxy = void 0;
const Log_1 = require("../../../Core/Common/Log"),
    MathUtils_1 = require("../../../Core/Utils/MathUtils"),
    EventDefine_1 = require("../../Common/Event/EventDefine"),
    EventSystem_1 = require("../../Common/Event/EventSystem"),
    ConfigManager_1 = require("../../Manager/ConfigManager"),
    ControllerHolder_1 = require("../../Manager/ControllerHolder"),
    ConfirmBoxDefine_1 = require("../../Module/ConfirmBox/ConfirmBoxDefine"),
    InputDistributeController_1 = require("../../Ui/InputDistribute/InputDistributeController"),
    InputMappingsDefine_1 = require("../../Ui/InputDistribute/InputMappingsDefine"),
    TouchFingerDefine_1 = require("../../Ui/TouchFinger/TouchFingerDefine"),
    TouchFingerManager_1 = require("../../Ui/TouchFinger/TouchFingerManager"),
    TouchUiEditViewModel_1 = require("./TouchUiEditViewModel");
class TouchUiEditProxy {
    constructor(i, e, t) {
        this.ERi = i, this.N$u = e, this.V$u = t, this.Yzt = void 0, this.j$u = new Map, this.p5l = [], this.bQu =
            0, this.RQu = 0, this.H$u = () => {
                var i = [];
                for (const t of this.j$u.values()) i.push(t.Data);
                this.N$u.SaveData(i);
                var e = this.N$u?.GetGroupConfig()
                    ?.Id ?? 0;
                0 === e ? Log_1.Log.CheckError() && Log_1.Log.Error("TouchUiEdit", 95, "保存改键数据出错，分组Id无效") : (Log_1
                    .Log.CheckDebug() && Log_1.Log.Debug("TouchUiEdit", 95, "保存改键数据", ["group", e]),
                    EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnTouchUiEditSave, e))
            }, this.Eqt = (i, e) => {
                var e = e.TouchType,
                    t = Number(i);
                switch (e) {
                    case 0:
                        this.$$u(!0, t);
                        break;
                    case 1:
                        this.$$u(!1, t);
                        break;
                    case 2:
                        this.imr(t)
                }
            }
    }
    get UVi() {
        return TouchUiEditViewModel_1.TouchUiEditViewModel.GetCurrentSelectedItem()
    }
    SetView(i) {
        this.Yzt = i
    }
    async OnBeforeStartAsync() {
        var i = [];
        for (const e of this.N$u.GetResIdList()) i.push(e);
        await this.ERi.LoadPanel(this.Yzt.GetAttachRoot(), i, this.N$u.GetGroupConfig())
    }
    OnStart() {
        TouchUiEditViewModel_1.TouchUiEditViewModel.SetRootItem(this.ERi.GetRootItem());
        var i = this.N$u.GetResIdList(),
            e = new Set,
            t = this.N$u.GetGroupConfig()
            ?.Id ?? 0;
        for (const u of i) {
            var n, s, o, r, h = ConfigManager_1.ConfigManager.CommonTouchUiEditConfig.GetConfigListByPanelResId(u);
            if (h) {
                for (const p of h) p.EditGroup === t && (n = p.ItemIndex, s = p.SubPanelIndex, (s = this.ERi
                    .GetItem(u, n, s)) && (e.add(s), o = this.N$u.GetData(u, n), (s = this.V$u(s, o))
                    .SetData(o), (o = this.N$u.GetStorageId(u, n)) && this.j$u.set(o, s), this.p5l.push(s),
                    s.Data?.DefaultSelect && TouchUiEditViewModel_1.TouchUiEditViewModel
                    .SetCurrentSelectedItem(s), Log_1.Log.CheckDebug())) && Log_1.Log.Debug("TouchUiEdit", 95,
                    "创建初始改键数据", ["configId", o], ["resId", u], ["itemIndex", n]);
                for (const a of this.ERi.GetRegistryItemList(u)) e.has(a) || (r = this.V$u(a, void 0), this.p5l
                    .push(r))
            }
        }
        this.W$u()
    }
    OnBeforeDestroy() {
        this.Q$u(), TouchUiEditViewModel_1.TouchUiEditViewModel.SetCurrentSelectedItem(void 0);
        for (const i of this.p5l) i.OnViewDestroy();
        this.j$u.clear(), this.p5l.length = 0, this.ERi.OnViewDestroy()
    }
    OnTick(i) {
        !this.Yzt || !this.UVi || 0 === this.bQu && 0 === this.RQu || this.UVi.SetOffset(this.UVi.Data.OffsetX +
            this.bQu, this.UVi.Data.OffsetY + this.RQu)
    }
    SetOffsetDeltaX(i) {
        this.bQu = i
    }
    SetOffsetDeltaY(i) {
        this.RQu = i
    }
    SetScale(i) {
        this.UVi?.SetScale(i)
    }
    SetAlpha(i) {
        this.UVi?.SetAlpha(i)
    }
    SetHierarchyIndex(i) {
        this.UVi?.SetHierarchyIndex(i)
    }
    Save(i = !0) {
        i && this.K$u() ? ((i = new ConfirmBoxDefine_1.ConfirmBoxDataNew(103))
            .FunctionMap.set(2, () => {
                this.H$u(), this.Yzt?.CloseMe()
            }), ControllerHolder_1.ControllerHolder.ConfirmBoxController.ShowConfirmBoxNew(i)) : (Log_1.Log
            .CheckDebug() && Log_1.Log.Debug("TouchUiEdit", 95, "EditProxy.Save.SaveImp"), this.H$u(), this.Yzt
            ?.CloseMe())
    }
    Reset() {
        for (const t of this.j$u.values()) {
            var i, e = this.N$u.GetResPair(t.Data.StorageId);
            e && ([e, i] = e, e = this.N$u.GetDefaultData(e, i)) && (t.SetScale(e.Scale), t.SetOffset(e.OffsetX, e
                .OffsetY), t.SetAlpha(e.Alpha), t.SetHierarchyIndex(e.HierarchyIndex))
        }
    }
    ResetEditData() {
        this.N$u.ResetEditData()
    }
    IsEdited() {
        for (const i of this.j$u.values())
            if (i.IsEdited()) return !0;
        return !1
    }
    K$u() {
        for (let e = 0; e < this.p5l.length; e++) {
            var t = this.p5l[e];
            if (t.Data?.ShouldCheckOverlap && (t.RootItem.IsUIActiveInHierarchy() && t.RootItem.IsRaycastTarget()))
                for (let i = e + 1; i < this.p5l.length; i++) {
                    var n = this.p5l[i];
                    if (t.RootItem.GetOverlapWith(n.RootItem)) return !0
                }
        }
        return !1
    }
    W$u() {
        InputDistributeController_1.InputDistributeController.BindTouches([InputMappingsDefine_1.touchIdMappings
            .Touch1, InputMappingsDefine_1.touchIdMappings.Touch2, InputMappingsDefine_1.touchIdMappings
            .Touch3, InputMappingsDefine_1.touchIdMappings.Touch4, InputMappingsDefine_1.touchIdMappings
            .Touch5, InputMappingsDefine_1.touchIdMappings.Touch6, InputMappingsDefine_1.touchIdMappings
            .Touch7, InputMappingsDefine_1.touchIdMappings.Touch8, InputMappingsDefine_1.touchIdMappings
            .Touch9, InputMappingsDefine_1.touchIdMappings.Touch10
        ], this.Eqt)
    }
    Q$u() {
        InputDistributeController_1.InputDistributeController.UnBindTouches([InputMappingsDefine_1.touchIdMappings
            .Touch1, InputMappingsDefine_1.touchIdMappings.Touch2, InputMappingsDefine_1.touchIdMappings
            .Touch3, InputMappingsDefine_1.touchIdMappings.Touch4, InputMappingsDefine_1.touchIdMappings
            .Touch5, InputMappingsDefine_1.touchIdMappings.Touch6, InputMappingsDefine_1.touchIdMappings
            .Touch7, InputMappingsDefine_1.touchIdMappings.Touch8, InputMappingsDefine_1.touchIdMappings
            .Touch9, InputMappingsDefine_1.touchIdMappings.Touch10
        ], this.Eqt)
    }
    $$u(i, e) {
        e = TouchFingerManager_1.TouchFingerManager.GetTouchFingerData(e);
        e && (i ? TouchUiEditViewModel_1.TouchUiEditViewModel.AddTouchFingerData(e) : TouchUiEditViewModel_1
            .TouchUiEditViewModel.RemoveTouchFingerData(e))
    }
    imr(i) {
        if (this.UVi && !(TouchUiEditViewModel_1.TouchUiEditViewModel.GetTouchFingerDataCount() < 2)) {
            var e, t = TouchUiEditViewModel_1.TouchUiEditViewModel.GetTouchFingerData(TouchFingerDefine_1
                    .EFingerIndex.One),
                n = TouchUiEditViewModel_1.TouchUiEditViewModel.GetTouchFingerData(TouchFingerDefine_1.EFingerIndex
                    .Two),
                t = t.GetFingerIndex(),
                n = n.GetFingerIndex(),
                t = TouchFingerManager_1.TouchFingerManager.GetFingerExpandCloseValue(t, n),
                n = MathUtils_1.MathUtils.RangeClamp(t, this.N$u.MinTouchMoveDifference, this.N$u
                    .MaxTouchMoveDifference, this.N$u.MinTouchMoveValue, this.N$u.MaxTouchMoveValue),
                t = this.UVi.Data.Scale + n * this.N$u.ControlScaleRate,
                n = this.Yzt.GetScaleSlider();
            let i = t;
            n && (e = n.MinValue, n = n.MaxValue, i = MathUtils_1.MathUtils.Clamp(t, e, n)), this.UVi.SetScale(i)
        }
    }
}
exports.TouchUiEditProxy = TouchUiEditProxy;
//# sourceMappingURL=TouchUiEditProxy.js.map
