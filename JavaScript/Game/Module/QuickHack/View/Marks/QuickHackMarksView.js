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
        this.Dzp = void 0;
        this.W9p = void 0;
        this.cz = void 0;
        this.Q9p = void 0;
        this.X9p = t =>
        {
            this.xzp(t)
        };
        this.H9p = t =>
        {
            var e;
            this.W9p && (e = this.W9p.get(t)) && (this.W9p.delete(t), e.Destroy())
        }
    }
    Initialize(t)
    {
        super.Initialize(t);
        t = ModelManager_1.ModelManager.QuickHackModel.MarkManager;
        if (t)
        {
            t.UpdateMarks();
            for (const e of t.GetMarks()) this.xzp(e)
        }
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuickHackStartMark; this.X9p)
    }
    Reset()
    {
        super.Reset();
        this.W9p?.clear();
        this.W9p = void 0;
        this.Dzp?.Clear();
        this.Dzp = void 0;
        this.cz = void 0;
        this.Q9p = void 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuickHackStartMark; this.X9p)
    }
    OnShowBattleChildViewPanel()
    {
        ModelManager_1.ModelManager.QuickHackModel.MarkManager?.UpdateMarks()
    }
    Update()
    {
        this.Bzp();
        this.kzp()
    }
    Bzp()
    {
        if (this.Dzp && !(this.Dzp.Size <= 0))
            for (let t = 0; t < SHOW_MAX_SIZE_PER_UPDATE; t++)
            {
                var e = this.Dzp.Pop();
                if (e && this.Y9p(e); this.Dzp.Size <= 0) break
            }
    }
    kzp()
    {
        if (this.W9p && !(this.W9p.size <= 0))
        {
            ModelManager_1.ModelManager.QuickHackModel.MarkManager?.UpdateMarks();
            this.cz || (this.cz = Vector_1.Vector.Create());
            this.Q9p || (this.Q9p = Vector2D_1.Vector2D.Create());
            var t, e;
            i = [];
            for ([t, e] of this.W9p) e.GetWorldLocation(this.cz) ? HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(this.cz.ToUeVector(); this.Q9p) ? (e.SetActive(!0); e.GetRootItem().SetAnchorOffset(this.Q9p.ToUeVector2D())) : e.SetActive(!1) : (e.Destroy(), i.push(t));
            for (const s of i) this.W9p.delete(s)
        }
    }
    xzp(t)
    {
        this.Dzp || (this.Dzp = new Queue_1.Queue);
        this.Dzp.Push(t)
    }
    async Y9p(t)
    {
        var e;
        i = t.GetOwner();
        i?.Valid && (e = await this.J9p(i); this.W9p || (this.W9p = new Map); this.W9p.set(i, e), e.RegisterMarkOwner(i; this.H9p), await e.StartMarkAsync(t))
    }
    async J9p(t)
    {
        t = this.W9p?.get(t);
        return t || await (t = new QuickHackMarksItem_1.QuickHackMarksItem).CreateByResourceIdAsync(QuickHackDefine_1.QUICK_HACK_MARKS_ITEM; this.RootItem), t
    }
}
exports.QuickHackMarksView = QuickHackMarksView;
//# sourceMappingURL=QuickHackMarksView.js.map
