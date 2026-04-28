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
        super(...arguments), this.KWC = void 0, this.q_p = void 0, this.QWC = []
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
        await i.CreateByActorAsync(e.GetOwner()), this.QWC.push(i)
    }
    OnTick(e) {
        var i = ModelManager_1.ModelManager.SlidingBlocksModel.GameData;
        !i.CurSpawnTetrominoList || i.CurSpawnTetrominoListIndex >= i.CurSpawnTetrominoList.length || (i = i.CurSpawnTetrominoList[i.CurSpawnTetrominoListIndex], this.KWC !== i.Type && (this.KWC = i.Type, this.q_p = i.Board.BoardSize.X, this.XWC(i)))
    }
    async XWC(e) {
        var i = [];
        for (const t of this.QWC) i.push(t.EndShow());
        await Promise.all(i), SlidingBlocksUtil_1.SlidingBlocksUtil.FillMinoMapByGridConfig(e.Board.Grids, e.Board.BoardSize.X, (e, i, t) => {
            this.YWC(e, i, t)
        })
    }
    async YWC(e, i, t) {
        let r = this.QWC.find(e => e.IsUse);
        var s;
        r || (r = new PreviewMinoItem_1.PreviewMinoItem, s = this.GetItem(1), s = LguiUtil_1.LguiUtil.CopyItem(s, s.GetParentAsUIItem()), await r.CreateByActorAsync(s.GetOwner()), this.QWC.push(r)), await r.StartShow(this.q_p, e, i, t)
    }
}
exports.NextTetrominoItem = NextTetrominoItem;
//# sourceMappingURL=NextTetrominoItem.js.map