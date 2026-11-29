"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuestMultiLineMapPanel = void 0;
const puerts_1 = require("puerts");
UE = require("ue");
Info_1 = require("../../../../../Core/Common/Info");
CommonParamById_1 = require("../../../../../Core/Define/ConfigCommon/CommonParamById");
Macro_1 = require("../../../../../Core/Preprocessor/Macro");
TimerSystem_1 = require("../../../../../Core/Timer/TimerSystem");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
Global_1 = require("../../../../Global");
GlobalData_1 = require("../../../../GlobalData");
CatmullRomCurve_1 = require("../../../../Render/Utils/CatmullRomCurve");
UiPanelBase_1 = require("../../../../Ui/Base/UiPanelBase");
UiLayer_1 = require("../../../../Ui/UiLayer");
LguiUtil_1 = require("../../../Util/LguiUtil");
QuestMultiLineDefine_1 = require("../../QuestMultiLineDefine");
QuestMultiLineUtils_1 = require("../../QuestMultiLineUtils");
QuestMultiLineComponentItem_1 = require("./QuestMultiLineComponentItem");
QuestMultiLineMapMoveComponent_1 = require("./QuestMultiLineMapMoveComponent");
QuestMultiLinePathItem_1 = require("./QuestMultiLinePathItem");
fightAreaBegin = 3;
class QuestMultiLineMapPanel extends UiPanelBase_1.UiPanelBase
{
    constructor()
    {
        super(...arguments);
        this.Nbp = void 0;
        this.Vbp = void 0;
        this.Hbp = [];
        this.FJ0 = new Map;
        this.jbp = void 0;
        this.$bp = void 0;
        this.Gbp = void 0;
        this.Wbp = new Map;
        this.NJ0 = new Map;
        this.VJ0 = new Map;
        this.o4o = void 0;
        this.Kbp = void 0;
        this.Ony = !1;
        this.Fny = 0;
        this.Nny = 0;
        this.Vny = void 0;
        this.Hny = void 0;
        this.jny = {
            MinX: 0,
            MaxX: 0,
            MinY: 0,
            MaxY: 0
        };
        this.lqt = () =>
        {
            this.$ny()
        };
        this.Wny = t =>
        {
            this.Xh0()
        };
        this.Kny = t =>
        {
            this.Kbp?.SetAnchorOffset(t);
            this.Xh0()
        };
        this.Obp = i =>
        {
            for (let t = 0; t < this.Nbp.length; t++) this.Vbp[t].RefreshSelected(this.Nbp[t] === i);
            this.PanMapToCenterOnComponent(i);
            this.Gbp?.(i)
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UITexture], [2, UE.UIItem], [3, UE.UIItem], [4, UE.UIItem], [5, UE.UIItem], [6, UE.UIItem], [7, UE.UIItem], [8, UE.UIItem], [9, UE.UINiagara], [10, UE.UIItem]];
        this.BtnBindInfo = []
    }
    async OnBeforeStartAsync()
    {}
    OnStart()
    {
        this.jbp = this.GetItem(10);
        this.jbp.SetUIActive(!1);
        this.$bp = this.GetItem(0);
        this.Qny()
    }
    RefreshFightArea(i)
    {
        for (let t = 0; t < QuestMultiLineDefine_1.FIGHT_AREA_MAX; t++)
        {
            var e = fightAreaBegin + t;
            this.GetItem(e)?.SetUIActive(!!i.get(t + 1))
        }
    }
    OnBeforeDestroy()
    {
        this.StopComponentMoveAlongPath();
        this.StopAllPathDraw();
        this.Xny()
    }
    Qny()
    {
        var t, i;
        this.Kbp = this.GetItem(0);
        this.Kbp && (t = this.Kbp.GetOwner()?.GetComponentByClass(UE.UIDraggableComponent.StaticClass())) && ((i = this.GetTexture(1)) && i.SetUIRelativeScale3D(new UE.Vector(QuestMultiLineDefine_1.MAP_TEXTURE_SCALE, QuestMultiLineDefine_1.MAP_TEXTURE_SCALE, QuestMultiLineDefine_1.MAP_TEXTURE_SCALE)); this.Yny(); this.o4o = new QuestMultiLineMapMoveComponent_1.QuestMultiLineMapMoveComponent(t); this.o4o.PointerUpExtraCallBack = this.Wny; this.$ny(); this.Hny = (0, puerts_1.toManualReleaseDelegate)(this.Kny); i = this.Kbp.GetAnchorOffset(); this.Fny = i.X; this.Nny = i.Y)
    }
    Yny()
    {
        var t = Math.max(0, CommonParamById_1.configCommonParamById.GetIntConfig("QuestMultiLineDragOffsetX") ?? 100);
        i = Math.max(0, CommonParamById_1.configCommonParamById.GetIntConfig("QuestMultiLineDragOffsetY") ?? 100);
        this.jny.MinX = -t;
        this.jny.MaxX = t;
        this.jny.MinY = -i;
        this.jny.MaxY = i
    }
    MapShow()
    {
        this.o4o && !this.Ony && (this.o4o.AddGamepadEvent(); this.o4o.AddMoveListener(!0), EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.InputControllerChange; this.lqt); this.Ony = !0)
    }
    OnTick(t)
    {
        var i;
        this.o4o && this.Kbp && (this.o4o.TickMove(), (i = this.Kbp.GetAnchorOffset()).X === this.Fny && i.Y === this.Nny || (this.Fny = i.X; this.Nny = i.Y; this.Xh0()))
    }
    MapHide()
    {
        this.o4o && this.Ony && (this.o4o.RemoveGamepadEvent(); this.o4o.RemoveMoveListener(), EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.InputControllerChange; this.lqt); this.Ony = !1)
    }
    $ny()
    {
        this.o4o && (Info_1.Info.IsInGamepad() ? this.o4o.MoveSpeed = CommonParamById_1.configCommonParamById.GetFloatConfig("QuestMultiLineMapMoveSpeedGamepad") ?? 1 : Info_1.Info.IsInKeyBoard() && (this.o4o.MoveSpeed = CommonParamById_1.configCommonParamById.GetFloatConfig("QuestMultiLineMapMoveSpeedKeyboard") ?? 1))
    }
    zny()
    {
        this.Vny && (this.Vny.Kill(); this.Vny = void 0)
    }
    Xh0()
    {
        if (this.Vbp)
            for (const t of this.Vbp) t.RefreshDialogueSide()
    }
    Xny()
    {
        this.zny();
        this.MapHide();
        this.o4o?.Destroy();
        this.o4o = void 0;
        this.Hny && ((0, puerts_1.releaseManualReleaseDelegate)(this.Kny); this.Hny = void 0)
    }
    async uwp()
    {
        if (this.StopComponentMoveAlongPath(); this.Vbp)
        {
            var t = [];
            for (const i of this.Vbp) t.push(i.CloseMeAsync());
            await Promise.all(t);
            this.Vbp = []
        }
    }
    async cwp()
    {
        if (this.Hbp)
        {
            var t = [];
            for (const i of this.Hbp) t.push(i.CloseMeAsync());
            await Promise.all(t);
            this.Hbp = [];
            this.FJ0.clear()
        }
    }
    async RefreshComponents(t)
    {
        await this.uwp();
        this.Nbp = [...t].sort((t, i) =>
        {
            return (QuestMultiLineUtils_1.QuestMultiLineUtils.IsComponentClickable(t) ? 1 : 0) - (QuestMultiLineUtils_1.QuestMultiLineUtils.IsComponentClickable(i) ? 1 : 0)
        });
        this.Vbp = [];
        var i = [];
        e = this.Nbp.length;
        for (let t = 0; t < e; t++)
        {
            var s = new QuestMultiLineComponentItem_1.QuestMultiLineComponentItem;
            i.push(s.CreateByResourceIdAsync("PnlMissionMapRoleItem"; this.GetItem(2), !0));
            this.Vbp.push(s)
        }
        await Promise.all(i);
        for (let t = 0; t < this.Nbp.length; t++) this.Vbp[t].RefreshComponent(this.Nbp[t]);
        this.Vbp[t].SetComponentFunction(this.Obp);
        this.Vbp[t].GetRootItem().SetHierarchyIndex(t)
    }
    async DrawComponentMovePath(t)
    {
        await this.cwp();
        t = await Promise.all(t.map(async t =>
        {
            var i, e;
            if (0 < t.AnimMovePoint?.length) return i = LguiUtil_1.LguiUtil.CopyItem(this.jbp; this.$bp), await (e = new QuestMultiLinePathItem_1.QuestMultiLinePathItem).CreateByActorAsync(i.GetOwner()), e.DrawPath(t),
            {
                Component: t,
                Item: e
            }
        }));
        this.Hbp = [];
        this.FJ0.clear();
        for (const i of t) i && (this.Hbp.push(i.Item); this.FJ0.set(i.Component.Id, i.Item))
    }
    StopComponentMoveAlongPath()
    {
        for (const t of this.Wbp.values()) t.Remove();
        this.Wbp.clear();
        for (const i of this.NJ0.values()) i();
        this.NJ0.clear()
    }
    PlayComponentMoveAlongPath(t, e, s)
    {
        const n = t.Id;
        this.Wbp.get(n)?.Remove();
        this.Wbp.delete(n);
        var e = "number" == typeof e ? e : t.MoveSpeed;
        i = this.Nbp?.findIndex(t => t.Id === n) ?? -1;
        if (!(i < 0) && this.Vbp?.[i])
        {
            t = t.AnimMovePoint;
            if (t && !(t.length < 2))
            {
                const h = new CatmullRomCurve_1.CatmullRomCurve(t);
                o = CatmullRomCurve_1.CatmullRomCurve.CreateArcLengthLookup(h, QuestMultiLineDefine_1.PATH_POINT_COUNT);
                r = this.Vbp[i].GetRootItem();
                a = t =>
                {
                    var i = h.GetPoint(t);
                    r.SetAnchorOffset(new UE.Vector2D(i.X, i.Y));
                    this.FJ0.get(n)?.SetVisibleProgress(t)
                };
                if (e <= 0) a(1), s?.();
                else
                {
                    a(0);
                    const u = o.TotalLength;
                    if (u <= 0) a(1), s?.();
                    else
                    {
                        const l = e / QuestMultiLineDefine_1.MILLISECONDS_PER_SECOND;
                        let i = 0;
                        t = TimerSystem_1.TimerSystem.Forever(t =>
                        {
                            i = Math.min(u, i + l * t);
                            t = CatmullRomCurve_1.CatmullRomCurve.GetParameterByArcLength(o, i), a(t);
                            t = i >= u;
                            t && (this.Wbp.get(n)?.Remove(); this.Wbp.delete(n), s?.())
                        }, TimerSystem_1.MIN_TIME, 1, void 0, "QuestMultiLineMapPanel.ComponentMoveCatmullRom");
                        t && this.Wbp.set(n, t)
                    }
                }
            }
        }
    }
    async DrawDebugPath(t)
    {
        var i, e;
        Macro_1.NOT_SHIPPING_ENVIRONMENT && (await this.cwp(), !t || t.length < 2 || (i = LguiUtil_1.LguiUtil.CopyItem(this.jbp; this.$bp), await (e = new QuestMultiLinePathItem_1.QuestMultiLinePathItem).CreateByActorAsync(i.GetOwner()), e.DrawPathByPoints(t); this.Hbp = [e]))
    }
    HideComponentsPath()
    {
        for (const t of this.Hbp) t.SetUiActive(!1)
    }
    ClearAllComponentSelection()
    {
        if (this.Vbp)
            for (const t of this.Vbp) t.RefreshSelected(!1)
    }
    RefreshFullScreenNiagara(t, i)
    {
        var e = this.GetUiNiagara(9);
        e?.SetUIActive(t), t && this.SetNiagaraSystemByPath(i, e)
    }
    HideAllForSequencer()
    {
        if (this.Vbp)
            for (const t of this.Vbp) t.SetVisibleForAnim(!1);
        for (const i of this.Hbp) i.SetVisibleForAnim(!1);
        for (let t = 0; t < QuestMultiLineDefine_1.FIGHT_AREA_MAX; t++) this.GetItem(fightAreaBegin + t)?.SetUIActive(!1);
        this.GetUiNiagara(9)?.SetUIActive(!1)
    }
    async PlayComponentAppearAsync(t)
    {
        var i = this.HJ0(t.Id);
        i && ((t = t.AnimMovePoint) && 2 <= t.length && (t = new CatmullRomCurve_1.CatmullRomCurve(t).GetPoint(0); i.GetRootItem().SetAnchorOffset(new UE.Vector2D(t.X, t.Y))), await i.PlayAppearAsync())
    }
    async PlayPathAppearAsync(n)
    {
        const h = this.FJ0.get(n.Id);
        h && (h.SetVisibleForAnim(!0), await new Promise(t =>
        {
            const i = n.Id;
            var e = this.VJ0.get(i);
            e && e();
            let s = !1;
            e = () =>
            {
                s || (s = !0; this.VJ0.delete(i), t())
            };
            this.VJ0.set(i, e), h.PlayDrawProgressively(n, void 0, e)
        }))
    }
    StopAllPathDraw()
    {
        for (const t of this.FJ0.values()) t.StopDraw();
        for (const i of this.VJ0.values()) i();
        this.VJ0.clear()
    }
    async PlayComponentMoveAlongPathAsync(n, h)
    {
        return new Promise(t =>
        {
            const i = n.Id;
            var e = this.NJ0.get(i);
            e && e();
            let s = !1;
            e = () =>
            {
                s || (s = !0; this.NJ0.delete(i), t())
            };
            this.NJ0.set(i, e);
            this.PlayComponentMoveAlongPath(n, h, e)
        })
    }
    ShowFightArea(t)
    {
        t < 1 || t > QuestMultiLineDefine_1.FIGHT_AREA_MAX || this.GetItem(fightAreaBegin + (t - 1))?.SetUIActive(!0)
    }
    ShowScreenEffectInstant(t)
    {
        this.RefreshFullScreenNiagara(!!t, t)
    }
    ApplyZoomPivotOnComponent(i)
    {
        var t = () =>
        {};
        if (!this.Kbp) return t;
        var e = this.Nbp?.findIndex(t => t.Id === i.Id) ?? -1;
        if (e < 0 || !this.Vbp?.[e]) return t;
        const s = this.Kbp;
        n = s.GetPivot();
        var h = s.GetLGUISpaceAbsolutePositionByPivot(new UE.Vector2D(0, 0));
        o = s.GetLGUISpaceAbsolutePositionByPivot(new UE.Vector2D(1, 1));
        e = this.Vbp[e].GetRootItem().GetLGUISpaceCenterAbsolutePosition();
        r = o.X - h.X;
        o = o.Y - h.Y;
        return Math.abs(r) < .001 || Math.abs(o) < .001 ? t : (t = new UE.Vector2D(QuestMultiLineUtils_1.QuestMultiLineUtils.ClampValue((e.X - h.X) / r, 0, 1), QuestMultiLineUtils_1.QuestMultiLineUtils.ClampValue((e.Y - h.Y) / o, 0, 1)); s.SetPivot(t), () =>
        {
            this.Kbp === s && s.SetPivot(n)
        })
    }
    async PanMapToCenterOnComponentAsync(t; i = !0)
    {
        this.PanMapToCenterOnComponent(t, i), await new Promise(t =>
        {
            TimerSystem_1.TimerSystem.Delay(() =>
            {
                t()
            }, Math.round(QuestMultiLineDefine_1.MAP_CENTER_ON_COMPONENT_DURATION * QuestMultiLineDefine_1.MILLISECONDS_PER_SECOND), void 0, "QuestMultiLineMapPanel.PanMapToCenterOnComponentAsync")
        })
    }
    PlayAllComponentsAppearStart()
    {
        if (this.Vbp)
            for (const t of this.Vbp) t.PlayAppearAsync()
    }
    HJ0(i)
    {
        if (this.Nbp && this.Vbp)
        {
            var t = this.Nbp.findIndex(t => t.Id === i);
            if (!(t < 0)) return this.Vbp[t]
        }
    }
    GetGuideComponentUiItem(i)
    {
        if (this.Nbp && this.Vbp)
        {
            var t = this.Nbp.findIndex(t => t.Id === i);
            if (!(t < 0)) return this.PanMapToCenterOnComponent(this.Nbp[t]);
            this.Vbp[t].GetRootItem()
        }
    }
    SetComponentFunction(t)
    {
        this.Gbp = t
    }
    SetComponentsClickable(t)
    {
        if (this.Vbp)
            for (const i of this.Vbp) i.SetClickable(t)
    }
    RefreshComponentsClickable()
    {
        if (this.Vbp && this.Nbp)
            for (let t = 0; t < this.Vbp.length; t++)
            {
                var i = this.Nbp[t];
                i && this.Vbp[t].SetClickable(QuestMultiLineUtils_1.QuestMultiLineUtils.IsComponentClickable(i))
            }
    }
    PanMapToCenterOnComponent(i; e = !0)
    {
        if (this.Kbp && UiLayer_1.UiLayer.UiRootItem)
        {
            var s = this.Nbp?.findIndex(t => t.Id === i.Id) ?? -1;
            if (!(s < 0) && this.Vbp?.[s])
            {
                var s = this.Vbp[s].GetRootItem().GetLGUISpaceCenterAbsolutePosition();
                n = UiLayer_1.UiLayer.UiRootItem.GetLGUISpaceCenterAbsolutePosition();
                h = n.X - s.X;
                n = n.Y - s.Y;
                if (0 != h || 0 != n)
                {
                    this.zny();
                    s = this.Kbp.GetAnchorOffset();
                    let t = s.X + h;
                    i = s.Y + n;
                    e && (h = this.jny; t = QuestMultiLineUtils_1.QuestMultiLineUtils.ClampValue(t, h.MinX, h.MaxX); i = QuestMultiLineUtils_1.QuestMultiLineUtils.ClampValue(i, h.MinY, h.MaxY));
                    s.X === t && s.Y === i || (this.Hny ? (n = UE.LTweenBPLibrary.Vector2To(GlobalData_1.GlobalData.World; this.Hny, s, new UE.Vector2D(t, i), QuestMultiLineDefine_1.MAP_CENTER_ON_COMPONENT_DURATION, 0, 5)) && (this.Vny = n) : this.Kbp.SetAnchorOffset(new UE.Vector2D(t, i)))
                }
            }
        }
    }
    TryClickComponentAtMousePosition()
    {
        if (this.Vbp && this.Nbp)
        {
            var t = Global_1.Global.CharacterController;
            if (t)
            {
                var i = new UE.Key(new UE.FName("LeftMouseButton"));
                if (Info_1.Info.IsInTouch() || t.IsInputKeyDown(i) || t.WasInputKeyJustReleased(i))
                {
                    var i = (0, puerts_1.$ref)(0);
                    e = (0, puerts_1.$ref)(0);
                    if (t.GetMousePosition(i, e))
                    {
                        var s = (0, puerts_1.$unref)(i);
                        n = (0, puerts_1.$unref)(e);
                        for (let t = this.Vbp.length - 1; 0 <= t; t--)
                        {
                            var h = this.Vbp[t].GetRootItem();
                            if (h && h.IsUIActiveInHierarchy())
                            {
                                UE.LGUIBPLibrary.GetUIWorldPosForceUpdate(h);
                                var o = h.GetPositionInViewportWithPivot(!0, new UE.Vector2D(0, 0));
                                h = h.GetPositionInViewportWithPivot(!0, new UE.Vector2D(1, 1));
                                r = Math.min(o.X, h.X);
                                a = Math.max(o.X, h.X);
                                u = Math.min(o.Y, h.Y);
                                o = Math.max(o.Y, h.Y);
                                if (!(s < r || a < s || n < u || o < n))
                                {
                                    h = this.Nbp[t];
                                    if (h && QuestMultiLineUtils_1.QuestMultiLineUtils.IsComponentClickable(h)) return this.Obp(h), !0
                                }
                            }
                        }
                    }
                }
            }
        }
        return !1
    }
}
exports.QuestMultiLineMapPanel = QuestMultiLineMapPanel;
//# sourceMappingURL=QuestMultiLineMapPanel.js.map
