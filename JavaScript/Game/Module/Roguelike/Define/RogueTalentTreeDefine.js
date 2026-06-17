"use strict";

function rogueLineIndex2NodeIndex(e) {
    return e >= exports.ROGUE_TALENT_TREE_LEFT_LINE_OFFSET ? e - exports.ROGUE_TALENT_TREE_LEFT_LINE_OFFSET : e >=
        exports.ROGUE_TALENT_TREE_BOTTOM_LINE_OFFSET ? e - exports.ROGUE_TALENT_TREE_BOTTOM_LINE_OFFSET : e >= exports
        .ROGUE_TALENT_TREE_MID_LINE_OFFSET ? e - exports.ROGUE_TALENT_TREE_MID_LINE_OFFSET : e
}
Object.defineProperty(exports, "__esModule", {
        value: !0
    }), exports.rogueLineIndex2NodeIndex = exports.ROGUE_TALENT_TREE_LEFT_LINE_OFFSET = exports
    .ROGUE_TALENT_TREE_BOTTOM_LINE_OFFSET = exports.ROGUE_TALENT_TREE_MID_LINE_OFFSET = exports
    .ROGUE_TALENT_TREE_TOP_LINE_OFFSET = exports.ROGUE_MAX_TALENT_NODES_IN_ROW = void 0, exports
    .ROGUE_MAX_TALENT_NODES_IN_ROW = 6, exports.ROGUE_TALENT_TREE_TOP_LINE_OFFSET = 0, exports
    .ROGUE_TALENT_TREE_MID_LINE_OFFSET = 6, exports.ROGUE_TALENT_TREE_BOTTOM_LINE_OFFSET = 12, exports
    .ROGUE_TALENT_TREE_LEFT_LINE_OFFSET = 18, exports.rogueLineIndex2NodeIndex = rogueLineIndex2NodeIndex;
//# sourceMappingURL=RogueTalentTreeDefine.js.map
