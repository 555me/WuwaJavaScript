"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseMainLevelViewModel = void 0;
class TrapDefenseMainLevelViewModel
{

    constructor()
    {

        this.Model = void 0;
        this.JumpDifficulty = void 0;
        this.JumpLevelData = void 0;
        this.IsInstance = !1
    }
    static Create(e)
    {

        var t = new TrapDefenseMainLevelViewModel;
        return t.Model = e, t
    }
    OnViewClose()
    {}
    SetJumpDifficulty(e)
    {

        this.JumpDifficulty = e
    }
    SetJumpLevelData(e)
    {

        this.JumpLevelData = this.Model.LevelDataFromIdMap.get(e ?? 0)
    }
    SetIsInstance(e)
    {

        this.IsInstance = e
    }
}
exports.TrapDefenseMainLevelViewModel = TrapDefenseMainLevelViewModel;
//# sourceMappingURL=TrapDefenseMainLevelViewModel.js.map
