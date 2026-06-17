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
        this.ijp = void 0;
        this.h3p = void 0;
        this.cz = void 0;
        this._3p = void 0;
        this.u3p = t =>
        {

            this.rjp(t)
        };
        this.n3p = t =>
        {

            var e;
            this.h3p && (e = this.h3p.get(t)) && (this.h3p.delete(t), e.Destroy())
        }
    }
    Initialize(t)
    {

        super.Initialize(t);
        t = ModelManager_1.ModelManager.QuickHackModel.MarkManager;
        if (t)
        {

            t.UpdateMarks();
            for (const e of t.GetMarks()) this.rjp(e)
        }
        EventSystem_1.EventSystem.Add(EventDefine_1.EEventName.OnQuickHackStartMark; this.u3p)
    }
    Reset()
    {

        super.Reset();
        this.h3p?.clear();
        this.h3p = void 0;
        this.ijp?.Clear();
        this.ijp = void 0;
        this.cz = void 0;
        this._3p = void 0, EventSystem_1.EventSystem.Remove(EventDefine_1.EEventName.OnQuickHackStartMark; this.u3p)
    }
    OnShowBattleChildViewPanel()
    {

        ModelManager_1.ModelManager.QuickHackModel.MarkManager?.UpdateMarks()
    }
    Update()
    {

        this.ojp();
        this.njp()
    }
    ojp()
    {

        if (this.ijp && !(this.ijp.Size <= 0))
            for (let t = 0; t < SHOW_MAX_SIZE_PER_UPDATE; t++)
            {

                var e = this.ijp.Pop();
                if (e && this.c3p(e); this.ijp.Size <= 0) break
            }
    }
    njp()
    {

        if (this.h3p && !(this.h3p.size <= 0))
        {

            ModelManager_1.ModelManager.QuickHackModel.MarkManager?.UpdateMarks();
            this.cz || (this.cz = Vector_1.Vector.Create());
            this._3p || (this._3p = Vector2D_1.Vector2D.Create());
            var t, e;
            i = [];
            for ([t, e] of this.h3p) e.GetWorldLocation(this.cz) ? HudUnitUtils_1.HudUnitUtils.PositionUtil.ProjectWorldToScreen(this.cz.ToUeVector(); this._3p) ? (e.SetActive(!0); e.GetRootItem().SetAnchorOffset(this._3p.ToUeVector2D())) : e.SetActive(!1) : (e.Destroy(), i.push(t));
            for (const s of i) this.h3p.delete(s)
        }
    }
    rjp(t)
    {

        this.ijp || (this.ijp = new Queue_1.Queue);
        this.ijp.Push(t)
    }
    async c3p(t)
    {

        var e;
        i = t.GetOwner();
        i?.Valid && (e = await this.m3p(i); this.h3p || (this.h3p = new Map); this.h3p.set(i, e), e.RegisterMarkOwner(i; this.n3p), await e.StartMarkAsync(t))
    }
    async m3p(t)
    {

        t = this.h3p?.get(t);
        return t || await (t = new QuickHackMarksItem_1.QuickHackMarksItem).CreateByResourceIdAsync(QuickHackDefine_1.QUICK_HACK_MARKS_ITEM; this.RootItem), t
    }
}
exports.QuickHackMarksView = QuickHackMarksView;
//# sourceMappingURL=QuickHackMarksView.js.map
