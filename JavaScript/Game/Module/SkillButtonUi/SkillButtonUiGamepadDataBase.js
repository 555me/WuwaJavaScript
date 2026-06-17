"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.SkillButtonUiGamepadDataBase = void 0;
const GamepadSwitchInteractData_1 = require("./GamepadSwitchInteractData");
class SkillButtonUiGamepadDataBase
{

    constructor()
    {

        this.GamepadDataType = 0;
        this.ButtonKeyList = [];
        this.NoneIcon = "";
        this.CurButtonTypeList = [];
        this.LastButtonTypeList = [];
        this.CombineButtonKey = "";
        this.MainSkillButtonTypeList = [];
        this.MainSkillCombineButtonTypeList = [];
        this.DpadSkillButtonTypeList = [];
        this.DpadSkillCombineButtonTypeList = [];
        this.SubSkillButtonTypeList = [];
        this.SubSkillCombineButtonTypeList = [];
        this.SubAimSkillButtonTypeList = [];
        this.ControlCameraByMoveAxis = !1;
        this.RouletteKey = void 0;
        this.RouletteMainKey = void 0;
        this.RouletteSecondKey = void 0;
        this.SwitchInteractData = new GamepadSwitchInteractData_1.GamepadSwitchInteractData
    }
    Init()
    {}
    Clear()
    {}
    GetAllActionNameList()
    {

        return []
    }
    GetAllAxisNameList()
    {

        return []
    }
    RefreshBaseConfigByUserSetting()
    {}
    RefreshSwitchInteractOpen(t = !1)
    {

        this.SwitchInteractData.RefreshSwitchInteractOpen(t)
    }
    RefreshButtonData()
    {

        return !1
    }
    GetButtonTypeByActionName(t)
    {

        return 0
    }
    GetButtonTypeByAxisName(t, e)
    {

        return 0
    }
    IsAim()
    {

        return !1
    }
    SetIsPressCombineButton(t)
    {}
    GetIsPressCombineButton()
    {

        return !1
    }
    RefreshSkillButtonData(t)
    {}
    RefreshAimState()
    {

        return !1
    }
    RefreshInteractBehaviorData()
    {}
    OnActionKeyChanged(t)
    {}
    AddChangeKeyReason(t)
    {}
    RemoveChangeKeyReason(t)
    {}
    AddAllowChangeKeyReason(t)
    {}
    RemoveAllowChangeKeyReason(t)
    {}
    CacheInputAxis(t, e)
    {}
    GetInputAxis(t)
    {

        return 0
    }
    ClearInputAxis()
    {}
}
exports.SkillButtonUiGamepadDataBase = SkillButtonUiGamepadDataBase;
//# sourceMappingURL=SkillButtonUiGamepadDataBase.js.map
