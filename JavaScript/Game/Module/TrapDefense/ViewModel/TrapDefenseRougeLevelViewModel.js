"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TrapDefenseRougeLevelViewModel = void 0;
class TrapDefenseRougeLevelViewModel
{

    constructor()
    {

        this.Model = void 0;
        this.JumpLevelData = void 0;
        this.IsInstance = !1
    }
    static Create(e)
    {

        var s = new TrapDefenseRougeLevelViewModel;
        return s.Model = e, s
    }
    OnViewClose()
    {}
    SetJumpLevelData(e)
    {

        this.JumpLevelData = this.Model.LevelDataFromIdMap.get(e ?? 0)
    }
    SetIsInstance(e)
    {

        this.IsInstance = e
    }
}
exports.TrapDefenseRougeLevelViewModel = TrapDefenseRougeLevelViewModel;
//# sourceMappingURL=TrapDefenseRougeLevelViewModel.js.map
