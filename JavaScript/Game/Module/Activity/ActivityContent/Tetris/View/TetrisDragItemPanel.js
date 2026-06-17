"use strict";
Object.defineProperty(exports, "__esModule",
{

    value: !0
});
exports.TetrisDragItemPanel = void 0;
const UE = require("ue");
UiPanelBase_1 = require("../../../../../Ui/Base/UiPanelBase");
LevelSequencePlayer_1 = require("../../../../Common/LevelSequencePlayer");
LguiUtil_1 = require("../../../../Util/LguiUtil");
TerisDefine_1 = require("../TerisDefine");
TetrisUtils_1 = require("../TetrisUtils");
TetrisGridPanel_1 = require("./TetrisGridPanel");
class TetrisDragItemPanel extends UiPanelBase_1.UiPanelBase
{

    constructor()
    {

        super(...arguments);
        this.NeC = new Map;
        this._Vf = void 0
    }
    OnRegisterComponent()
    {

        this.ComponentRegisterInfos = [[0, UE.UIItem], [1, UE.UIItem]]
    }
    async OnBeforeStartAsync()
    {

        var t = this.GetItem(0);
        s = this.GetItem(1);
        r = [];
        for (let i = 0; i < TerisDefine_1.GRID_SIZE; i++)
            for (let e = 0; e < TerisDefine_1.GRID_SIZE; e++) r.push(this.VeC(t, s,
            {

                Row: i,
                Column: e
            }));
        await Promise.all(r)
    }
    OnStart()
    {

        this._Vf = new LevelSequencePlayer_1.LevelSequencePlayer(this.RootItem)
    }
    ResetAllItems()
    {

        this.NeC.forEach(e =>
        {

            e.SetUiActive(!1)
        })
    }
    RefreshView(s)
    {

        if (s)
        {

            this.ResetAllItems();
            var e = TetrisUtils_1.TetrisUtils.FindAnchorOffset(s.Offsets);
            const r = TerisDefine_1.GRID_CENTER - e.Row;
            a = TerisDefine_1.GRID_CENTER - e.Column;
            s.Offsets.forEach((e, i) =>
            {

                let t = 0;
                (2 === s.GemFill || 1 === s.GemFill && i === s.GemOffSet) && (t = s.GemType);
                i = {

                    ColorId: s.ColorId,
                    GemType: t
                };
                e = {

                    Row: e.Row + r,
                    Column: e.Column + a
                };
                e = TetrisUtils_1.TetrisUtils.GenPosKey(e.Row, e.Column);
                e = this.NeC.get(e);
                e && (e.SetUiActive(!0), e.Refresh(i))
            });
            this._Vf.PlayLevelSequenceByName("Pick")
        }
    }
    async VeC(e, i, t)
    {

        var s = e.GetWidth();
        r = e.GetHeight();
        e = LguiUtil_1.LguiUtil.CopyItem(e, i);
        i = (e.SetActive(!0), s / 2 + t.Column * s);
        s = (e.SetAnchorOffsetX(i), -r / 2 - t.Row * r);
        i = (e.SetAnchorOffsetY(s), new TetrisGridPanel_1.TetrisGridPanel(t.Row, t.Column));
        await this.HeC(e, i)
    }
    async HeC(e, i)
    {

        await i.CreateThenShowByActorAsync(e.GetOwner(), e);
        this.NeC.set(TetrisUtils_1.TetrisUtils.GenPosKey(i.Row, i.Column), i)
    }
    OnBeforeDestroy()
    {

        this.NeC.clear();
        this._Vf?.Clear();
        this._Vf = void 0
    }
}
exports.TetrisDragItemPanel = TetrisDragItemPanel;
//# sourceMappingURL=TetrisDragItemPanel.js.map
