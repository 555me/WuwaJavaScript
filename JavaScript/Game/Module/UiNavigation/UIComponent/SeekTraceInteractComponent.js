"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SeekTraceResetItemComponent = exports.SeekTraceSelectItemComponent = exports.SeekTraceMoveRightComponent = exports.SeekTraceMoveLeftComponent = exports.SeekTraceMoveDownComponent = exports.SeekTraceMoveUpComponent = void 0;
const EventDefine_1 = require("../../../Common/Event/EventDefine");
EventSystem_1 = require("../../../Common/Event/EventSystem");
ModelManager_1 = require("../../../Manager/ModelManager");
HotKeyComponent_1 = require("./HotKeyComponent");
class SeekTraceBaseMoveComponent extends HotKeyComponent_1.HotKeyComponent
{

    OnRefreshSelfHotKeyState(e)
    {

        this.SetVisibleMode(2, !0)
    }
    OnPress(e)
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SeekTraceMoveActionInput; this.GetMoveDirection(), !0)
    }
    OnRelease(e)
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SeekTraceMoveActionInput; this.GetMoveDirection(), !1)
    }
    OnInputAxis(e, t)
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SeekTraceMoveAxisInput; this.GetMoveDirection(), t)
    }
}
class SeekTraceMoveUpComponent extends SeekTraceBaseMoveComponent
{

    GetMoveDirection()
    {

        return 1
    }
}
exports.SeekTraceMoveUpComponent = SeekTraceMoveUpComponent;
class SeekTraceMoveDownComponent extends SeekTraceBaseMoveComponent
{

    GetMoveDirection()
    {

        return 2
    }
}
exports.SeekTraceMoveDownComponent = SeekTraceMoveDownComponent;
class SeekTraceMoveLeftComponent extends SeekTraceBaseMoveComponent
{

    GetMoveDirection()
    {

        return 3
    }
}
exports.SeekTraceMoveLeftComponent = SeekTraceMoveLeftComponent;
class SeekTraceMoveRightComponent extends SeekTraceBaseMoveComponent
{

    GetMoveDirection()
    {

        return 4
    }
}
exports.SeekTraceMoveRightComponent = SeekTraceMoveRightComponent;
class SeekTraceSelectItemComponent extends HotKeyComponent_1.HotKeyComponent
{

    OnRefreshSelfHotKeyState(e)
    {

        this.SetVisibleMode(2, !0)
    }
    OnPress(e)
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SeekTraceSelectItemInput)
    }
}
exports.SeekTraceSelectItemComponent = SeekTraceSelectItemComponent;
class SeekTraceResetItemComponent extends HotKeyComponent_1.HotKeyComponent
{

    OnRefreshSelfHotKeyState(e)
    {

        this.SetVisibleMode(2, void 0 !== ModelManager_1.ModelManager.SeekTraceModel.SelectedItem)
    }
    OnPress(e)
    {

        EventSystem_1.EventSystem.Emit(EventDefine_1.EEventName.SeekTraceResetItemInput)
    }
}
exports.SeekTraceResetItemComponent = SeekTraceResetItemComponent;
//# sourceMappingURL=SeekTraceInteractComponent.js.map
