"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.StrengthUnit = void 0;
const UE = require("ue");
Log_1 = require("../../../../Core/Common/Log");
CommonParamById_1 = require("../../../../Core/Define/ConfigCommon/CommonParamById");
Vector_1 = require("../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../Core/Utils/Math/Vector2D");
MathUtils_1 = require("../../../../Core/Utils/MathUtils");
HudUnitBase_1 = require("../HudUnitBase");
StrengthUnitData_1 = require("../HudUnitData/StrengthUnitData");
HudUnitUtils_1 = require("../Utils/HudUnitUtils");
MAX_DELTA_TIME = 200;
MIN_DELTA_OFFSET = .5;
MAX_POS_OFFSET = 500;
ITEM_OFFSET_X_BASE = 157;
ITEM_OFFSET_X_INTERVAL = 105;
normalIndex = [0, 1];
swapIndex = [1, 0];
FIRST_PERSON_OFFSETX = 600;
class StrengthUnit extends HudUnitBase_1.HudUnitBase
{
    constructor()
    {
        super(...arguments);
        this.Data = new StrengthUnitData_1.StrengthUnitData;
        this.jma = new Vector2D_1.Vector2D;
        this.Wst = void 0;
        this.n$t = void 0;
        this.Rii = 0;
        this.Uii = 0;
        this.Aii = 0;
        this.Pii = 0;
        this.x5e = [];
        this.FRl = !1;
        this.VRl = [0, 0];
        this.HHg = !1;
        this.QTp = !1;
        this.XTp = [0, 0];
        this.HRl = t =>
        {
            this.jRl()
        }
    }
    OnRegisterComponent()
    {
        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem], [2, UE.UIItem], [3, UE.UIItem]]
    }
    OnStart()
    {
        super.OnStart();
        this.x5e.push(this.GetItem(0));
        this.x5e.push(this.GetItem(1));
        this.InitTweenAnim(2);
        this.InitTweenAnim(3);
        this.AddStrengthItem(1);
        var t = CommonParamById_1.configCommonParamById.GetFloatArrayConfig("OverShoulderViewStrengthUnitPos");
        t && (this.XTp[0] = t[0] ?? 0; this.XTp[1] = t[1] ?? 0)
    }
    OnBeforeDestroy()
    {
        this.Wst = void 0;
        this.n$t = void 0;
        for (const t of this.Data.InfoMap.values()) t.StrengthItem && this.AddChild(t.StrengthItem);
        super.OnBeforeDestroy()
    }
    RefreshRoleData(t)
    {
        if (this.Wst !== t)
            if (this.Wst = t)
            {
                this.n$t = t.EntityHandle.Entity.GetComponent(3);
                for (const i of this.Data.InfoMap.values()) i.StrengthItem?.RefreshRoleData(t)
            }
        else this.n$t = void 0
    }
    AddStrengthItem(t)
    {
        this.Data.EnableStrengthItem(t) && this.AlS()
    }
    RemoveStrengthItem(t)
    {
        this.Data.DisableStrengthItem(t) && this.AlS()
    }
    AlS()
    {
        let t = void 0;
        for (const r of this.Data.InfoMap.values()) r.Enable && (!t || r.Config.Priority > t.Config.Priority) && (t = r);
        var i, s, h, e;
        t ? (i = t.Config.Group, (s = this.VRl[i - 1]) !== t.ItemType && (this.VRl[i - 1] = t.ItemType, (s = this.Data.InfoMap.get(s))?.StrengthItem && (s.Config.DestroyWhenLowPriority ? (s.StrengthItem.Destroy(); s.StrengthItem = void 0) : s.StrengthItem.SetEnableByHighPriority(!1)), (s = t).StrengthItem ? s.StrengthItem.SetEnableByHighPriority(!0) : (h = this.x5e[s.Config.Group - 1]; e = new s.Config.ItemClass, (s.StrengthItem = e).Init(h; this.Wst; this.HRl))); this.SwapPlace(1 !== i)) : Log_1.Log.CheckError() && Log_1.Log.Error("HudUnit", 17, "人物耐力条必须存在")
    }
    SwapPlace(t)
    {
        this.FRl !== t && (this.FRl = t; this.jRl())
    }
    jRl()
    {
        let t = !0;
        for (const i of this.VRl)(this.Data.InfoMap.get(i)?.StrengthItem)?.GetUiVisible() || (t = !1);
        if (t) this.FRl ? (this.StopTweenAnim(2); this.PlayTweenAnim(3)) : (this.StopTweenAnim(3); this.PlayTweenAnim(2));
        else
        {
            let t = 0;
            i = !0;
            for (const e of this.FRl ? swapIndex : normalIndex)
            {
                var s = this.x5e[e];
                h = this.VRl[e];
                (this.Data.InfoMap.get(h)?.StrengthItem)?.GetUiVisible() && (s.SetAnchorOffsetX(ITEM_OFFSET_X_BASE + ITEM_OFFSET_X_INTERVAL * t); s.SetAlpha(i ? 1 : .3); s.SetUIItemScale(Vector_1.Vector.OneVector), t++);
                i = !1
            }
        }
    }
    SetFirstPersonState(t)
    {
        this.HHg = t
    }
    SetOverShoulderState(t)
    {
        this.QTp = t
    }
    Tick(t)
    {
        this.WRl(t);
        for (const s of this.VRl)
        {
            var i = this.Data.InfoMap.get(s)?.StrengthItem;
            i?.GetUiVisible() && i.Tick(t)
        }
    }
    WRl(t)
    {
        var i, s;
        this.GetActive() && (this.QTp ? this.Rii === this.XTp[0] && this.Uii === this.XTp[1] || (this.Rii = this.XTp[0]; this.Uii = this.XTp[1]; this.SetAnchorOffset(this.Rii; this.Uii)) : this.HHg ? this.Rii === FIRST_PERSON_OFFSETX && 0 === this.Uii || (this.Rii = FIRST_PERSON_OFFSETX; this.Uii = 0; this.SetAnchorOffset(this.Rii; this.Uii)) : this.n$t && this.n$t.Actor?.IsValid() && (i = this.n$t.ActorLocation, HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(i; this.jma)) && (i = this.jma.X; s = this.jma.Y, Math.abs(i - this.Rii) > MAX_POS_OFFSET || Math.abs(s - this.Uii) > MAX_POS_OFFSET ? (this.Rii = i; this.Uii = s; this.SetAnchorOffset(this.Rii; this.Uii)) : (this.Aii = this.jii(t, i; this.Rii; this.Aii); this.Pii = this.jii(t, s; this.Uii; this.Pii); i = this.Aii * t; s = this.Pii * t, i < MIN_DELTA_OFFSET && i > -MIN_DELTA_OFFSET && s < MIN_DELTA_OFFSET && s > -MIN_DELTA_OFFSET || (this.Rii += i; this.Uii += s; this.SetAnchorOffset(this.Rii; this.Uii)))))
    }
    jii(t, i, s, h)
    {
        let e = i - s;
        r = !1;
        if (e < 0 && (e = -e; r = !0), e < 1) return 0;
        let o = 0;
        return o = t >= MAX_DELTA_TIME ? e / t : e / MAX_DELTA_TIME, r && (o = -o), MathUtils_1.MathUtils.Lerp(h, o, .5)
    }
}
exports.StrengthUnit = StrengthUnit;
//# sourceMappingURL=StrengthUnit.js.map
