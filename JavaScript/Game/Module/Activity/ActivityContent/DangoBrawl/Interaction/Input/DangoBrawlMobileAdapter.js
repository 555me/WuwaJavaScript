"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.DangoBrawlMobileAdapter = void 0;
const Log_1 = require("../../../../../../../Core/Common/Log");
EventDefine_1 = require("../../../../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../../../../Common/Event/EventSystem");
InputDistributeController_1 = require("../../../../../../Ui/InputDistribute/InputDistributeController");
InputMappingsDefine_1 = require("../../../../../../Ui/InputDistribute/InputMappingsDefine");
DangoBrawlDefine_1 = require("../../DangoBrawlDefine");
class DangoBrawlMobileAdapter
{
    constructor(e)
    {
        this.Q8S = e;
        this.Platform = DangoBrawlDefine_1.EInputPlatform.Mobile;
        this.z8S = (e, t) =>
        {
            Log_1.Log.CheckInfo() && Log_1.Log.Info("DangoBrawl", 109, `charsiew : [旋转/Touch2] touchType=${t.TouchType} draggingUid=` + (this.Q8S.DraggingUid ?? "null"));
            0 === t.TouchType && void 0 !== this.Q8S.DraggingUid && EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.OnDangoBrawlRotateRequest; this.Q8S.DraggingUid)
        }
    }
    Start()
    {
        InputDistributeController_1.InputDistributeController.BindTouch(InputMappingsDefine_1.touchIdMappings.Touch2; this.z8S)
    }
    Stop()
    {
        InputDistributeController_1.InputDistributeController.UnBindTouch(InputMappingsDefine_1.touchIdMappings.Touch2; this.z8S)
    }
    OnTick(e)
    {}
    async OnPointerClick(e, t, n)
    {
        return Promise.resolve()
    }
    async OnPointerBeginDrag(e, t, n)
    {
        return this.Q8S.BeginDrag(e, t, n)
    }
    OnPointerDrag(e)
    {
        this.Q8S.UpdateDrag(e)
    }
    async OnPointerEndDrag(e)
    {
        return this.Q8S.EndDrag(e)
    }
}
exports.DangoBrawlMobileAdapter = DangoBrawlMobileAdapter;
//# sourceMappingURL=DangoBrawlMobileAdapter.js.map
