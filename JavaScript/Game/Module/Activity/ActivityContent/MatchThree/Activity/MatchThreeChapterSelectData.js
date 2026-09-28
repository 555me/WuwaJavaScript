"use strict";
Object.defineProperty(exports, "__esModule",
{
    value: !0
});
exports.MatchThreeChapterSelectData = void 0;
class MatchThreeChapterSelectData
{
    constructor()
    {
        this.Chapter = 0;
        this.IsEndless = !1;
        this.LevelIds = []
    }
    get NormalLevelId()
    {
        return this.LevelIds[0] ?? 0
    }
    get HardLevelId()
    {
        return this.LevelIds[1] ?? 0
    }
    get PrimaryLevelId()
    {
        return this.LevelIds[0] ?? 0
    }
}
exports.MatchThreeChapterSelectData = MatchThreeChapterSelectData;
//# sourceMappingURL=MatchThreeChapterSelectData.js.map
