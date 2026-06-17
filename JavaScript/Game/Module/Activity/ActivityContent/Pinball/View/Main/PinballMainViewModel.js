"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.PinballMainViewModel = void 0;
class PinballMainViewModel
{

    constructor()
    {

        this.vxc = void 0;
        this.dQa = [];
        this.U6C = void 0;
        this.ChangePlanetTexture = void 0;
        this.ChangePlanetMaskTexture = void 0;
        this.ChangePlanetSwitchTexture = void 0;
        this.SetViewTitle = void 0;
        this.SetViewIcon = void 0;
        this.SetViewHelpId = void 0;
        this.SetViewHelpBtnActive = void 0;
        this.Dj1 = void 0
    }
    SetChapterData(t)
    {

        this.vxc = t
    }
    GetChapterData()
    {

        return this.vxc
    }
    SetLevelDataList(t)
    {

        this.dQa = t
    }
    GetLevelDataList()
    {

        return this.dQa
    }
    SetSelectLevelData(t)
    {

        this.U6C = t
    }
    ClearSelectLevelData()
    {

        this.U6C = void 0
    }
    GetSelectLevelData()
    {

        return this.U6C
    }
    SetOverrideCloseFunc(t)
    {

        this.Dj1 = t
    }
    ResetOverrideCloseFunc()
    {

        this.Dj1 = void 0
    }
    GetOverrideCloseFunc()
    {

        return this.Dj1
    }
}
exports.PinballMainViewModel = PinballMainViewModel;
//# sourceMappingURL=PinballMainViewModel.js.map
