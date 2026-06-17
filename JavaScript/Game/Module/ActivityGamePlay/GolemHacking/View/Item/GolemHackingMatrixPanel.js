"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.GolemHackingMatrixPanel = void 0;
const UE = require("ue"),
    Info_1 = require("../../../../../../Core/Common/Info"),
    StringUtils_1 = require("../../../../../../Core/Utils/StringUtils"),
    UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase"),
    GenericLayout_1 = require("../../../../Util/Layout/GenericLayout"),
    GolemHackingMatrixVerticalPanel_1 = require("./GolemHackingMatrixVerticalPanel"),
    GRID_WIDTH = 136,
    TIME_STRING = "{0}:{1}:{2}";
class GolemHackingMatrixPanel extends UiPanelBase_1.UiPanelBase {
    constructor(t) {
        super(), this.Proxy = t, this.Layout = void 0, this.NeedTick = !1, this.Zcp = () => {
            var t = new GolemHackingMatrixVerticalPanel_1.GolemHackingMatrixVerticalPanel(this.Proxy);
            return t.OnHoverCallback = this.edp, t.OnUnHoverCallback = this.tdp, t.OnClickedCallback = this
                .hJs, t
        }, this.edp = t => {
            var [i, s] = this.Proxy.GetIndexPos(t);
            this.OnHoverFakeVisible(t), this.GetTexture(5)
                .SetUIActive(!0), this.GetTexture(4)
                .SetUIActive(!0), s ? this.GetTexture(5)
                .SetAnchorOffsetX(1 + GRID_WIDTH * i) : this.GetTexture(4)
                .SetAnchorOffsetY(-1 * (1 + GRID_WIDTH * i)), this.UpdateBtnActiveState(), this.Proxy
                .OnHoveredMatrixGrid(t)
        }, this.tdp = t => {
            var [, i] = this.Proxy.GetIndexPos(t);
            this.OnUnHoverFakeHide(t), (i ? this.GetTexture(5) : this.GetTexture(4))
                .SetUIActive(!1), this.Proxy.OnUnHoveredMatrixGrid()
        }, this.hJs = t => {
            var [t, i] = this.Proxy.OnClickedGrid(t), s = this.GetTexture(4), e = this.GetTexture(5), h = (s
                    .SetHierarchyIndex(i ? 0 : 1), e.SetHierarchyIndex(i ? 1 : 0), s.changeColor), r = e
                .changeColor;
            Info_1.Info.IsMobileInputModel() && !Info_1.Info.IsInGamepad() && (s.SetUIActive(i), e
                    .SetUIActive(!i)), s.SetChangeColor(!i, h), e.SetChangeColor(i, r), i ? s
                .SetAnchorOffsetY(-1 * (1 + GRID_WIDTH * t)) : e.SetAnchorOffsetX(1 + GRID_WIDTH * t)
        }, this.idp = () => {
            this.SetNeedTick(!1);
            var t = this.GetTexture(4),
                i = this.GetTexture(5),
                s = (t.SetUIActive(!0), i.SetUIActive(!1), t.SetAnchorOffsetY(-1), t.SetHierarchyIndex(0), i
                    .SetHierarchyIndex(1), t.changeColor),
                e = i.changeColor,
                t = (t.SetChangeColor(!1, s), i.SetChangeColor(!0, e), this.Proxy.GetGridInfoMatrix());
            this.Layout.RefreshByData(t, () => {
                    this.UpdateBtnActiveState()
                }), this.OnUnHoverFakeHide(0, !0), this.GetSprite(3)
                ?.SetFillAmount(1), this.rdp(this.Proxy.GetMaxTime())
        }, this.odp = t => {
            for (const i of this.Layout.GetLayoutItemList()) i.OnCodeHover(t)
        }, this.ndp = () => {
            for (const t of this.Layout.GetLayoutItemList()) t.OnCodeUnHover()
        }, this.Tmp = () => {
            var i = new Map;
            for (const t of this.Layout.GetLayoutItemList())
                for (const o of t.GetAllGrid()) i.set(o.CurData.Index, o);
            var s = [],
                e = this.Proxy.GetPadSize();
            for (let t = 0; t < this.Proxy.OfficialAnswer.length; t++) {
                var h = this.Proxy.OfficialAnswer[t],
                    r = i.get(h),
                    n = r.GetRootItem()
                    .GetLGUISpaceAbsolutePosition(),
                    h = {
                        Index: h,
                        NextIndex: t < this.Proxy.OfficialAnswer.length - 1 ? this.Proxy.OfficialAnswer[t +
                            1] : -1,
                        Size: e,
                        Code: r.CurData.Code,
                        PosX: n.X,
                        PosY: n.Y,
                        PosZ: n.Z
                    };
                s.push(h)
            }
            return s
        }
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [0, UE.UIItem],
            [1, UE.UIItem],
            [2, UE.UIText],
            [3, UE.UISprite],
            [4, UE.UITexture],
            [5, UE.UITexture],
            [6, UE.UIHorizontalLayout],
            [7, UE.UIItem]
        ]
    }
    OnStart() {
        this.Layout = new GenericLayout_1.GenericLayout(this.GetHorizontalLayout(6), this.Zcp), this
            .InitCallback(), this.InitGamePlay(), this.GetTexture(5)
            .SetUIActive(!1)
    }
    InitCallback() {
        this.Proxy.ResetMatrixCallback = this.idp, this.Proxy.StartMatrixTickCallback = () => {
                this.SetNeedTick(!0)
            }, this.Proxy.StopMatrixTickCallback = () => {
                this.SetNeedTick(!1)
            }, this.Proxy.HoverCodeCallback = this.odp, this.Proxy.UnHoverCodeCallback = this.ndp, this.Proxy
            .OnGetHelpTips = this.Tmp
    }
    InitGamePlay() {
        var t = this.Proxy.GetNeedTick(),
            t = (this.GetItem(0)
                ?.SetUIActive(!t), this.GetItem(1)
                ?.SetUIActive(t), t && (this.GetSprite(3)
                    ?.SetFillAmount(1), this.rdp(this.Proxy.GetMaxTime())), this.Proxy.GetGridInfoMatrix());
        this.Layout.RefreshByData(t, () => {
            this.UpdateBtnActiveState()
        })
    }
    UpdateBtnActiveState() {
        for (const t of this.Layout.GetLayoutItemList()) t.UpdateBtnActiveState()
    }
    OnUnHoverFakeHide(t, i = !1) {
        for (const s of this.Layout.GetLayoutItemList()) s.OnUnHoverFakeHide(t, i)
    }
    OnHoverFakeVisible(t) {
        for (const i of this.Layout.GetLayoutItemList()) i.OnHoverFakeVisible(t)
    }
    rdp(t) {
        var i = Math.floor(Math.floor(t) / 60),
            s = Math.floor(t) % 60,
            t = Math.floor(100 * t) % 100,
            i = 10 <= i ? i.toString() : "0" + i,
            s = 10 <= s ? s.toString() : "0" + s,
            t = 10 <= t ? t.toString() : "0" + t,
            i = StringUtils_1.StringUtils.Format(TIME_STRING, i, s, t);
        this.GetText(2)
            ?.SetText(i)
    }
    SetNeedTick(t) {
        this.NeedTick = t
    }
    GetCodeButtonByIndex(t) {
        if (!this.Layout.IsLock)
            for (const s of this.Layout.GetLayoutItemList()) {
                var i = s.GetCodeButtonByIndex(t);
                if (i) return i
            }
    }
    GetCodeButtonNavListenerByIndex(t) {
        t = this.GetCodeButtonByIndex(t);
        if (t) return t.GetFirstUiItemWithNavListener()
    }
    GetVerticalPanelByIndex(t) {
        if (!this.Layout.IsLock) return this.Layout.GetLayoutItemByIndex(t)
    }
    OnTick(t) {
        var i;
        this.NeedTick && ([t, i] = this.Proxy.AddCurrentTime(t), i <= 0 || (this.rdp(t), this.GetSprite(3)
            ?.SetFillAmount(t / i), t <= 0 && this.SetNeedTick(!1)))
    }
}
exports.GolemHackingMatrixPanel = GolemHackingMatrixPanel;
//# sourceMappingURL=GolemHackingMatrixPanel.js.map
