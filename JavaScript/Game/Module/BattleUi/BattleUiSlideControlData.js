"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.BattleUiSlideControlData = void 0;
const Vector2D_1 = require("../../../Core/Utils/Math/Vector2D");
EventDefine_1 = require("../../Common/Event/EventDefine");
EventSystem_1 = require("../../Common/Event/EventSystem");
class BattleUiSlideControlData
{

    constructor()
    {

        this.yne = !1;
        this.Position = Vector2D_1.Vector2D.Create(0, 0);
        this.ckm = void 0;
        this.Kqg = Vector2D_1.Vector2D.Create(0, 0);
        this.TouchMoveDir = Vector2D_1.Vector2D.Create(0, 0);
        this.TouchId = -1
    }
    OnPress(t, e, i)
    {

        this.ckm = t;
        this.Position.Set(e, i);
        this.SetVisible(!0);
        this.Kqg.Set(0, 0);
        this.TouchMoveDir.Set(0, 0)
    }
    OnRelease(t)
    {

        this.ckm === t && (this.ckm = void 0; this.SetVisible(!1); this.Kqg.Set(0, 0); this.TouchMoveDir.Set(0, 0))
    }
    OnTouch(t)
    {

        0 === t.TouchType ? (this.Kqg.Set(t.TouchPosition.X, t.TouchPosition.Y); this.TouchMoveDir.Set(0, 0); this.TouchId = t.TouchId) : 2 === t.TouchType && this.TouchMoveDir.Set(t.TouchPosition.X - this.Kqg.X, t.TouchPosition.Y - this.Kqg.Y)
    }
    Preload()
    {}
    ForceStop()
    {

        this.SetVisible(!1);
        this.ckm = void 0
    }
    GetVisible()
    {

        return this.yne
    }
    SetVisible(t)
    {

        this.yne = t, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.BattleUiSlideControlVisibleChanged, t)
    }
}
exports.BattleUiSlideControlData = BattleUiSlideControlData;
//# sourceMappingURL=BattleUiSlideControlData.js.map
