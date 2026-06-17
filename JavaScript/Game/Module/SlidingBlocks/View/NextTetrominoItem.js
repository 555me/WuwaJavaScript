"use strict";
Object.defineProperty(exports, "__esModule", {
    value: !0
}), exports.NextTetrominoItem = void 0;
const UE = require("ue"),
    ModelManager_1 = require("../../../Manager/ModelManager"),
    UiPanelBase_1 = require("../../../Ui/Base/UiPanelBase"),
    LguiUtil_1 = require("../../Util/LguiUtil"),
    SlidingBlocksUtil_1 = require("../SlidingBlocksUtil"),
    PreviewMinoItem_1 = require("./PreviewMinoItem");
class NextTetrominoItem extends UiPanelBase_1.UiPanelBase {
    constructor() {
        super(...arguments), this.sZC = void 0, this.iRp = void 0, this.aZC = []
    }
    OnRegisterComponent() {
        this.ComponentRegisterInfos = [
            [1, UE.UIItem],
            [0, UE.UIItem]
        ]
    }
    async OnBeforeStartAsync() {
        var e = this.GetItem(1),
            i = new PreviewMinoItem_1.PreviewMinoItem;
        await i.CreateByActorAsync(e.GetOwner()), this.aZC.push(i)
    }
    OnTick(e) {
        var i = ModelManager_1.ModelManager.SlidingBlocksModel.GameData;
        !i.CurSpawnTetrominoList || i.CurSpawnTetrominoListIndex >= i.CurSpawnTetrominoList.length || (i = i
            .CurSpawnTetrominoList[i.CurSpawnTetrominoListIndex], this.sZC !== i.Type && (this.sZC = i.Type,
                this.iRp = i.Board.BoardSize.X, this.hZC(i)))
    }
    async hZC(e) {
        var i = [];
        for (const t of this.aZC) i.push(t.EndShow());
        await Promise.all(i), SlidingBlocksUtil_1.SlidingBlocksUtil.FillMinoMapByGridConfig(e.Board.Grids, e
            .Board.BoardSize.X, (e, i, t) => {
                this.lZC(e, i, t)
            })
    }
    async lZC(e, i, t) {
        let r = this.aZC.find(e => e.IsUse);
        var s;
        r || (r = new PreviewMinoItem_1.PreviewMinoItem, s = this.GetItem(1), s = LguiUtil_1.LguiUtil.CopyItem(
                s, s.GetParentAsUIItem()), await r.CreateByActorAsync(s.GetOwner()), this.aZC.push(r)), await r
            .StartShow(this.iRp, e, i, t)
    }
}
exports.NextTetrominoItem = NextTetrominoItem;
//# sourceMappingURL=NextTetrominoItem.js.map
