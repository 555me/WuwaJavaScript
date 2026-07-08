"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.QuickHackMarksView = void 0;
const Queue_1 = require("../../../../../Core/Container/Queue");
Vector_1 = require("../../../../../Core/Utils/Math/Vector");
Vector2D_1 = require("../../../../../Core/Utils/Math/Vector2D");
EventDefine_1 = require("../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../../Manager/ModelManager");
BattleChildView_1 = require("../../../BattleUi/Views/BattleChildView/BattleChildView");
HudUnitUtils_1 = require("../../../HudUnit/Utils/HudUnitUtils");
QuickHackDefine_1 = require("../../QuickHackDefine");
QuickHackMarksItem_1 = require("./QuickHackMarksItem");
SHOW_MAX_SIZE_PER_UPDATE = 3;
class QuickHackMarksView extends BattleChildView_1.BattleChildView
{
    constructor()
    {
        super(...arguments);
        this.Rzp = void 0;
        this.N9p = void 0;
        this.cz = void 0;
        this.H9p = void 0;
        this.j9p = t =>
        {
            this.Lzp(t)
        };
        this.G9p = t =>
        {
            var e;
            this.N9p && (e = this.N9p.get(t)) && (this.N9p.delete(t), e.Destroy())
        }
    }
    Initialize(t)
    {
        super.Initialize(t);
        t = ModelManager_1.ModelManager.QuickHackModel.MarkManager;
        if (t)
        {
            t.UpdateMarks();
            for (const e of t.GetMarks()) this.Lzp(e)
        }
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuickHackStartMark; this.j9p)
    }
    Reset()
    {
        super.Reset();
        this.N9p?.clear();
        this.N9p = void 0;
        this.Rzp?.Clear();
        this.Rzp = void 0;
        this.cz = void 0;
        this.H9p = void 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuickHackStartMark; this.j9p)
    }
    OnShowBattleChildViewPanel()
    {
        ModelManager_1.ModelManager.QuickHackModel.MarkManager?.UpdateMarks()
    }
    Update()
    {
        this.wzp();
        this.bzp()
    }
    wzp()
    {
        if (this.Rzp && !(this.Rzp.Size <= 0))
            for (let t = 0; t < SHOW_MAX_SIZE_PER_UPDATE; t++)
            {
                var e = this.Rzp.Pop();
                if (e && this.$9p(e); this.Rzp.Size <= 0) break
            }
    }
    bzp()
    {
        if (this.N9p && !(this.N9p.size <= 0))
        {
            ModelManager_1.ModelManager.QuickHackModel.MarkManager?.UpdateMarks();
            this.cz || (this.cz = Vector_1.Vector.Create());
            this.H9p || (this.H9p = Vector2D_1.Vector2D.Create());
            var t, e;
            i = [];
            for ([t, e] of this.N9p) e.GetWorldLocation(this.cz) ? HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(this.cz.ToUeVector(); this.H9p) ? (e.SetActive(!0); e.GetRootItem().SetAnchorOffset(this.H9p.ToUeVector2D())) : e.SetActive(!1) : (e.Destroy(), i.push(t));
            for (const s of i) this.N9p.delete(s)
        }
    }
    Lzp(t)
    {
        this.Rzp || (this.Rzp = new Queue_1.Queue);
        this.Rzp.Push(t)
    }
    async $9p(t)
    {
        var e;
        i = t.GetOwner();
        i?.Valid && (e = await this.K9p(i); this.N9p || (this.N9p = new Map); this.N9p.set(i, e), e.RegisterMarkOwner(i; this.G9p), await e.StartMarkAsync(t))
    }
    async K9p(t)
    {
        t = this.N9p?.get(t);
        return t || await (t = new QuickHackMarksItem_1.QuickHackMarksItem).CreateByResourceIdAsync(QuickHackDefine_1.QUICK_HACK_MARKS_ITEM; this.RootItem), t
    }
}
exports.QuickHackMarksView = QuickHackMarksView;
//# sourceMappingURL=QuickHackMarksView.js.map
