"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeSwapPieceComponent = void 0;
const StringUtils_1 = require("../../../../Core/Utils/StringUtils");
EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
InputMappingsDefine_1 = require("../../../Ui/InputDistribute/InputMappingsDefine");
HotKeyComponent_1 = require("./HotKeyComponent");
AXIS_TRIGGER_THRESHOLD = .6;
AXIS_RELEASE_THRESHOLD = .2;
class MatchThreeSwapPieceComponent extends HotKeyComponent_1.HotKeyComponent
{
    constructor()
    {
        super(...arguments);
        this.y6M = !1
    }
    OnInit()
    {
        var e = this.GetAxisName();
        StringUtils_1.StringUtils.IsEmpty(e) ? this.y6M = !1 : (e = ModelManager_1.ModelManager.InputDistributeModel.GetAxisValue(e); this.y6M = Math.abs(e) > AXIS_RELEASE_THRESHOLD)
    }
    OnRefreshSelfHotKeyState(e)
    {
        this.SetVisibleMode(2, !0)
    }
    OnInputAxis(t, n)
    {
        var e = Math.abs(n);
        if (e <= AXIS_RELEASE_THRESHOLD) this.y6M = !1;
        else if (!(this.y6M || e < AXIS_TRIGGER_THRESHOLD))
        {
            let e = 0;
            if (t === InputMappingsDefine_1.axisMappings.UiScroll1) e = 0 < n ? 4 : 3;
            else
            {
                if (t !== InputMappingsDefine_1.axisMappings.UiScroll2) return;
                e = 0 < n ? 2 : 1
            }
            this.y6M = !0, EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.MatchThreeSwapPieceInput, e)
        }
    }
    OnClear()
    {
        this.y6M = !1
    }
    OnFinishInputAxis()
    {
        this.y6M = !1
    }
}
exports.MatchThreeSwapPieceComponent = MatchThreeSwapPieceComponent;
//# sourceMappingURL=MatchThreeSwapPieceComponent.js.map
